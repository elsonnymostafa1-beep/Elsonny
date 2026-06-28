import { Component, ElementRef, AfterViewInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ARTICLES, SITE } from '../../core/site-data';
import { observeReveal } from '../../core/reveal.util';

@Component({
  selector: 'app-articles',
  imports: [RouterLink],
  templateUrl: './articles.html',
  styleUrl: './articles.scss',
})
export class Articles implements AfterViewInit {
  private readonly el = inject(ElementRef);
  readonly site     = SITE;
  readonly articles = ARTICLES;

  ngAfterViewInit(): void {
    observeReveal(this.el.nativeElement);
  }
}
