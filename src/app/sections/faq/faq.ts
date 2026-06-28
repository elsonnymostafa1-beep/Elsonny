import { Component, ElementRef, AfterViewInit, inject, signal } from '@angular/core';
import { FAQ_ITEMS, SITE } from '../../core/site-data';
import { observeReveal } from '../../core/reveal.util';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq implements AfterViewInit {
  private readonly el = inject(ElementRef);
  readonly site = SITE;
  readonly items = FAQ_ITEMS;
  readonly openIndex = signal<number | null>(0);

  ngAfterViewInit(): void {
    observeReveal(this.el.nativeElement);
  }

  toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }
}
