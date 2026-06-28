import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { SERVICES, SITE } from '../../core/site-data';

@Component({
  selector: 'app-services',
  imports: [DecimalPipe],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  readonly site = SITE;
  readonly services = SERVICES;

  whatsappUrl(message: string): string {
    return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  }
}
