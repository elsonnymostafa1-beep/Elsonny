import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ARTICLES, SITE } from '../../core/site-data';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';
import { WhatsappFloat } from '../../layout/whatsapp-float/whatsapp-float';
import { BookingTab } from '../../layout/booking-tab/booking-tab';

@Component({
  selector: 'app-article',
  imports: [RouterLink, Header, Footer, WhatsappFloat, BookingTab],
  templateUrl: './article.html',
  styleUrl: './article.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArticlePage implements OnInit {
  private readonly route    = inject(ActivatedRoute);
  private readonly titleSvc = inject(Title);
  private readonly metaSvc  = inject(Meta);
  private readonly sanitizer = inject(DomSanitizer);

  readonly site = SITE;
  article: (typeof ARTICLES)[0] | undefined;
  safeContent: SafeHtml = '';
  related: typeof ARTICLES = [];

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    this.article = ARTICLES.find(a => a.slug === slug);

    if (this.article) {
      this.titleSvc.setTitle(`${this.article.title} | ${SITE.clinic}`);
      this.metaSvc.updateTag({ name: 'description', content: this.article.excerpt });
      this.safeContent = this.sanitizer.bypassSecurityTrustHtml(this.article.content);
      this.related = ARTICLES.filter(a => a.slug !== slug).slice(0, 2);
    }
  }

  encode(text: string): string {
    return encodeURIComponent(text);
  }
}
