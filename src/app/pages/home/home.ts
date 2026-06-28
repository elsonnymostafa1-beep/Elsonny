import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { WhatsappFloat } from '../../layout/whatsapp-float/whatsapp-float';
import { BookingTab } from '../../layout/booking-tab/booking-tab';

import { Hero } from '../../sections/hero/hero';
import { About } from '../../sections/about/about';
import { Features } from '../../sections/features/features';
import { Stats } from '../../sections/stats/stats';
import { Services } from '../../sections/services/services';

import { Gallery } from '../../sections/gallery/gallery';
import { FeaturedProducts } from '../../sections/featured-products/featured-products';
import { Clinics } from '../../sections/clinics/clinics';
import { Articles } from '../../sections/articles/articles';
import { Faq } from '../../sections/faq/faq';
import { Contact } from '../../sections/contact/contact';
import { SITE } from '../../core/site-data';

@Component({
  selector: 'app-home',
  imports: [
    Header,
    Footer,
    WhatsappFloat,
    BookingTab,
    Hero,
    About,
    Features,
    Stats,
    Services,

    Gallery,
    FeaturedProducts,
    Clinics,
    Articles,
    Faq,
    Contact,
  ],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home implements OnInit {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  ngOnInit(): void {
    this.title.setTitle(`${SITE.clinic} | ${SITE.tagline}`);
    this.meta.updateTag({ name: 'description', content: SITE.subtitle });
  }
}
