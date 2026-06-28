"""Process website images with AI background removal and designer polish."""

from __future__ import annotations

import io
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps
from rembg import remove

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public" / "Assets"
OUT = ASSETS / "processed"


def rembg_cutout(img: Image.Image) -> Image.Image:
    buf = io.BytesIO()
    img.convert("RGB").save(buf, format="PNG")
    result = remove(buf.getvalue())
    return Image.open(io.BytesIO(result)).convert("RGBA")


def defringe(img: Image.Image, threshold: int = 240) -> Image.Image:
    arr = np.array(img, dtype=np.uint8)
    rgb = arr[:, :, :3].astype(np.float32)
    alpha = arr[:, :, 3]

    bright = (rgb[:, :, 0] > threshold) & (rgb[:, :, 1] > threshold) & (rgb[:, :, 2] > threshold)
    semi = (alpha > 20) & (alpha < 245) & bright
    arr[semi, 3] = np.clip(arr[semi, 3] * 0.35, 0, 255).astype(np.uint8)

    return Image.fromarray(arr, "RGBA")


def auto_crop_alpha(img: Image.Image, padding: int = 24) -> Image.Image:
    alpha = img.split()[3]
    bbox = alpha.getbbox()
    if not bbox:
        return img
    left, top, right, bottom = bbox
    w, h = img.size
    return img.crop(
        (
            max(0, left - padding),
            max(0, top - padding),
            min(w, right + padding),
            min(h, bottom + padding),
        )
    )


def enhance_photo(img: Image.Image) -> Image.Image:
    rgb = Image.merge("RGB", img.split()[:3])
    alpha = img.split()[3]

    rgb = ImageEnhance.Color(rgb).enhance(1.08)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.06)
    rgb = ImageEnhance.Brightness(rgb).enhance(1.02)
    rgb = ImageEnhance.Sharpness(rgb).enhance(1.2)

    return Image.merge("RGBA", (*rgb.split(), alpha))


def soften_alpha_edge(img: Image.Image, radius: float = 0.8) -> Image.Image:
    r, g, b, a = img.split()
    a = a.filter(ImageFilter.GaussianBlur(radius))
    return Image.merge("RGBA", (r, g, b, a))


def save_web(img: Image.Image, name: str) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    png = OUT / f"{name}.png"
    webp = OUT / f"{name}.webp"
    img.save(png, optimize=True)
    img.save(webp, quality=90, method=6)
    print(f"  -> {png.name} ({img.size[0]}x{img.size[1]})")


def process_hero() -> None:
    print("Hero doctor (AI cutout)...")
    src = ASSETS / "WhatsApp Image 2026-06-20 at 11.19.44 PM.jpeg"
    img = Image.open(src)
    img = ImageOps.exif_transpose(img)
    w, h = img.size
    img = img.crop((int(w * 0.08), int(h * 0.02), int(w * 0.92), int(h * 0.72)))
    img = rembg_cutout(img)
    img = defringe(img)
    img = auto_crop_alpha(img, padding=28)
    img = enhance_photo(img)
    img = soften_alpha_edge(img, 0.6)
    img.thumbnail((720, 900), Image.Resampling.LANCZOS)
    save_web(img, "hero-doctor")


def process_about() -> None:
    print("About doctor (crop + enhance)...")
    src = ASSETS / "WhatsApp Image 2026-06-20 at 11.19.46 PM.jpeg"
    img = Image.open(src)
    w, h = img.size
    img = img.crop((int(w * 0.08), int(h * 0.05), int(w * 0.92), int(h * 0.95)))
    img = ImageOps.exif_transpose(img)

    rgb = ImageEnhance.Color(img.convert("RGB")).enhance(1.06)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.05)
    rgb = ImageEnhance.Sharpness(rgb).enhance(1.1)
    rgb = rgb.filter(ImageFilter.UnsharpMask(radius=1.2, percent=90, threshold=2))
    rgb.thumbnail((640, 760), Image.Resampling.LANCZOS)
    save_web(rgb.convert("RGBA"), "about-doctor")


def process_logo() -> None:
    print("Header logo (AI cutout)...")
    src = ASSETS / "WhatsApp Image 2026-06-20 at 11.24.55 PM.jpeg"
    img = Image.open(src)
    w, h = img.size
    crop_w = int(w * 0.68)
    crop_h = int(h * 0.48)
    left = (w - crop_w) // 2
    top = int(h * 0.22)
    img = img.crop((left, top, left + crop_w, top + crop_h))
    img = rembg_cutout(img)
    img = defringe(img, threshold=235)
    img = auto_crop_alpha(img, padding=10)
    img = enhance_photo(img)
    img.thumbnail((280, 120), Image.Resampling.LANCZOS)
    save_web(img, "logo-header")


def main() -> None:
    process_hero()
    process_about()
    process_logo()
    print("Done.")


if __name__ == "__main__":
    main()
