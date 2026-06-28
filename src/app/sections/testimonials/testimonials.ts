import { Component, ElementRef, AfterViewInit, inject } from '@angular/core';
import { SITE, TESTIMONIALS } from '../../core/site-data';
import { observeReveal } from '../../core/reveal.util';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials implements AfterViewInit {
  private readonly el = inject(ElementRef);
  readonly site = SITE;
  readonly testimonials = TESTIMONIALS;

  ngAfterViewInit(): void {
    observeReveal(this.el.nativeElement);
  }
}
