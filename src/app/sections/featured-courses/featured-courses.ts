import { Component, ElementRef, AfterViewInit, inject } from '@angular/core';
import { SITE } from '../../core/site-data';
import { observeReveal } from '../../core/reveal.util';

@Component({
  selector: 'app-featured-courses',
  templateUrl: './featured-courses.html',
  styleUrl: './featured-courses.scss',
})
export class FeaturedCourses implements AfterViewInit {
  private readonly el = inject(ElementRef);
  readonly site = SITE;

  readonly types = [
    { label: 'كورسات مجانية', desc: 'محتوى تعليمي للجميع', icon: '🎓' },
    { label: 'كورسات مدفوعة', desc: 'برامج متخصصة مع شهادة', icon: '📚' },
  ];

  ngAfterViewInit(): void {
    observeReveal(this.el.nativeElement);
  }
}
