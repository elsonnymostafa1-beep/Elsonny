import { Component, ElementRef, AfterViewInit, inject } from '@angular/core';
import { CLINICS } from '../../core/site-data';
import { observeReveal } from '../../core/reveal.util';

@Component({
  selector: 'app-clinics',
  templateUrl: './clinics.html',
  styleUrl: './clinics.scss',
})
export class Clinics implements AfterViewInit {
  private readonly el = inject(ElementRef);
  readonly clinics = CLINICS;

  ngAfterViewInit(): void {
    observeReveal(this.el.nativeElement);
  }

  whatsappUrl(phone: string): string {
    const sanitized = phone.replace(/^0/, '201');
    return `https://wa.me/${sanitized}`;
  }
}
