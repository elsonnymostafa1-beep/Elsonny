import { Component, ElementRef, AfterViewInit, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SITE, STATS, StatItem, WHY_US_HIGHLIGHTS } from '../../core/site-data';

@Component({
  selector: 'app-stats',
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
})
export class Stats implements AfterViewInit {
  private readonly el = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  readonly site = SITE;
  readonly stats = STATS;
  readonly highlights = WHY_US_HIGHLIGHTS;
  readonly animated = signal(false);

  displayValue(stat: StatItem, progress = 1): string {
    if (stat.decimals != null) {
      return (stat.value * progress).toFixed(stat.decimals) + stat.suffix;
    }
    return Math.floor(stat.value * progress).toLocaleString('ar-EG') + stat.suffix;
  }

  ngAfterViewInit(): void {
    // Render final values immediately for SSR & non-JS users
    this.renderFinalValues();

    // Skip observer setup when running on the server (SSR)
    if (!isPlatformBrowser(this.platformId)) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.animated()) {
          this.animated.set(true);
          this.animateCounters();
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px 40px 0px' },
    );

    const band = this.el.nativeElement.querySelector('.why-us__band');
    if (band) observer.observe(band);
  }

  private animateCounters(): void {
    // Guard: respect prefers-reduced-motion for accessibility
    if (!isPlatformBrowser(this.platformId)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.stats.forEach((stat, i) => {
      const el = this.el.nativeElement.querySelector(`[data-stat="${i}"]`);
      if (!el) return;

      const duration = 1800;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = this.displayValue(stat, eased);
        if (progress < 1) requestAnimationFrame(step);
      };

      el.textContent = this.displayValue(stat, 0);
      requestAnimationFrame(step);
    });
  }

  private renderFinalValues(): void {
    this.stats.forEach((stat, i) => {
      const el = this.el.nativeElement.querySelector(`[data-stat="${i}"]`);
      if (el) el.textContent = this.displayValue(stat, 1);
    });
  }
}
