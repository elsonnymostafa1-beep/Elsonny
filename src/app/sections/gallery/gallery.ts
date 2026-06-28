import {
  Component,
  AfterViewInit,
  OnDestroy,
  inject,
  signal,
  computed,
  PLATFORM_ID,
  ChangeDetectionStrategy,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { GALLERY_IMAGES, SITE } from '../../core/site-data';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Gallery implements AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;
  private touchStartX = 0;

  readonly site = SITE;
  readonly images = GALLERY_IMAGES;
  readonly current = signal(0);
  readonly isPlaying = signal(true);
  readonly lightboxImage = signal<string | null>(null);

  readonly total = computed(() => this.images.length);

  /** الصورة الحالية */
  readonly currentImage = computed(() => this.images[this.current()]);

  /** الصورة السابقة (circular) */
  readonly prevImage = computed(() => {
    const idx = (this.current() - 1 + this.total()) % this.total();
    return this.images[idx];
  });

  /** الصورة التالية (circular) */
  readonly nextImage = computed(() => {
    const idx = (this.current() + 1) % this.total();
    return this.images[idx];
  });

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startAutoPlay();
    }
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  private startAutoPlay(): void {
    this.stopAutoPlay();
    this.autoPlayTimer = setInterval(() => {
      if (this.isPlaying()) this.next();
    }, 4500);
  }

  private stopAutoPlay(): void {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  next(): void {
    this.current.update((c) => (c + 1) % this.total());
  }

  prev(): void {
    this.current.update((c) => (c - 1 + this.total()) % this.total());
  }

  goTo(index: number): void {
    this.current.set(index);
  }

  togglePlay(): void {
    this.isPlaying.update((p) => !p);
  }

  pause(): void {
    this.isPlaying.set(false);
  }

  resume(): void {
    this.isPlaying.set(true);
  }

  // ─── Touch / Swipe ────────────────────────────────────────
  onTouchStart(e: TouchEvent): void {
    this.touchStartX = e.changedTouches[0].screenX;
    this.pause();
  }

  onTouchEnd(e: TouchEvent): void {
    const diff = this.touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? this.next() : this.prev();
    }
    this.resume();
  }

  // ─── Lightbox ────────────────────────────────────────────
  openLightbox(src: string): void {
    this.lightboxImage.set(src);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }
  }

  closeLightbox(): void {
    this.lightboxImage.set(null);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }
}
