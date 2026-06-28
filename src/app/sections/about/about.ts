import { ChangeDetectionStrategy, Component, ElementRef, AfterViewInit, inject } from '@angular/core';
import { CREDENTIALS, DOCTOR_IMAGES, SITE } from '../../core/site-data';
import { observeReveal } from '../../core/reveal.util';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About implements AfterViewInit {
  private readonly el = inject(ElementRef);
  readonly site = SITE;
  readonly credentials = CREDENTIALS;
  /** صورة الدكتور المعالجة (webp + png) */
  readonly doctorImage = DOCTOR_IMAGES.about;
  readonly encodedMsg = encodeURIComponent('أريد التواصل مع الدكتور');

  ngAfterViewInit(): void {
    observeReveal(this.el.nativeElement);
  }
}
