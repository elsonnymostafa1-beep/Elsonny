import { Component, ElementRef, AfterViewInit, inject } from '@angular/core';
import { FEATURES } from '../../core/site-data';
import { observeReveal } from '../../core/reveal.util';

@Component({
  selector: 'app-features',
  templateUrl: './features.html',
  styleUrl: './features.scss',
})
export class Features implements AfterViewInit {
  private readonly el = inject(ElementRef);
  readonly features = FEATURES;

  ngAfterViewInit(): void {
    observeReveal(this.el.nativeElement);
  }
}
