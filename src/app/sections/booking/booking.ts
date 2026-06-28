import { Component } from '@angular/core';
import { SITE } from '../../core/site-data';

const BOOKING_URL = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('أريد حجز موعد في العيادة')}`;

@Component({
  selector: 'app-booking',
  templateUrl: './booking.html',
  styleUrl: './booking.scss',
})
export class Booking {
  readonly site = SITE;
  /** رابط واتساب للحجز — محسوب مسبقاً */
  readonly bookingUrl = BOOKING_URL;
}
