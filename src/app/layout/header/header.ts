import {
  Component,
  HostListener,
  inject,
  signal,
  PLATFORM_ID,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NAV_LINKS, SITE } from '../../core/site-data';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  readonly site = SITE;
  readonly navLinks = NAV_LINKS;
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly activeSection = signal<string>('home');

  private observer: IntersectionObserver | null = null;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.setupSectionObserver();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private setupSectionObserver(): void {
    const fragments = this.navLinks.map((l) => l.fragment);

    this.observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry most visible in the viewport
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (fragments.includes(id)) {
            this.activeSection.set(id);
          }
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.1, 0.5, 1],
      }
    );

    // Observe each linked section
    fragments.forEach((id) => {
      const el = document.getElementById(id);
      if (el) this.observer!.observe(el);
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.scrolled.set(window.scrollY > 50);
  }

  scrollToSection(fragment: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = document.getElementById(fragment);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    this.closeMenu();
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
