export function asset(filename: string): string {
  return `/Assets/${encodeURIComponent(filename)}`;
}

export function beforeAfterAsset(filename: string): string {
  return `/Assets/Befpre%26After/${encodeURIComponent(filename)}`;
}

export function processedAsset(name: string): { webp: string; png: string } {
  const base = `/Assets/processed/${name}`;
  return { webp: `${base}.webp`, png: `${base}.png` };
}
