import { Component } from '@angular/core';
import { SITE } from '../../core/site-data';

@Component({
  selector: 'app-booking-tab',
  template: `
    <a
      [href]="bookingUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="booking-tab"
      aria-label="احجز موعدك عبر واتساب"
    >
      <span class="booking-tab__icon" aria-hidden="true">«</span>
      <span class="booking-tab__text">الحجز</span>
    </a>
  `,
  styles: `
    .booking-tab {
      position: fixed;
      top: 50%;
      right: 0;
      left: auto;
      transform: translateY(-50%);
      z-index: 900;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      width: 42px;
      padding: 1.25rem 0.35rem;
      background: var(--gold-gradient);
      color: var(--white);
      border-radius: 12px 0 0 12px;
      box-shadow: -4px 0 20px rgba(212, 175, 55, 0.35);
      transition: var(--transition);
      writing-mode: vertical-rl;
    }

    .booking-tab:hover {
      width: 48px;
      filter: brightness(1.05);
    }

    .booking-tab__icon {
      writing-mode: horizontal-tb;
      font-size: 1rem;
      font-weight: 700;
      line-height: 1;
    }

    .booking-tab__text {
      font-weight: 800;
      font-size: 0.95rem;
      letter-spacing: 0.05em;
    }

    @media (max-width: 768px) {
      .booking-tab {
        width: 36px;
        padding: 1rem 0.25rem;
      }

      .booking-tab__text {
        font-size: 0.85rem;
      }
    }
  `,
})
export class BookingTab {
  readonly bookingUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('أريد حجز موعد في العيادة')}`;
}
