import { Component, ElementRef, AfterViewInit, inject } from '@angular/core';
import { SITE } from '../../core/site-data';
import { observeReveal } from '../../core/reveal.util';

@Component({
  selector: 'app-featured-products',
  templateUrl: './featured-products.html',
  styleUrl: './featured-products.scss',
})
export class FeaturedProducts implements AfterViewInit {
  private readonly el = inject(ElementRef);
  readonly site = SITE;

  readonly categories = [
    { icon: '💊', name: 'أدوية' },
    { icon: '🧴', name: 'مكملات غذائية' },
    { icon: '🥗', name: 'منتجات غذائية' },
    { icon: '📏', name: 'أجهزة قياس' },
    { icon: '🏥', name: 'منتجات العيادة' },
  ];

  ngAfterViewInit(): void {
    observeReveal(this.el.nativeElement);
  }
}
