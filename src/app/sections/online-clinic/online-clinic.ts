import { Component } from '@angular/core';
import { SITE } from '../../core/site-data';

const ONLINE_URL = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('أريد الاشتراك في العيادة الأونلاين')}`;

@Component({
  selector: 'app-online-clinic',
  templateUrl: './online-clinic.html',
  styleUrl: './online-clinic.scss',
})
export class OnlineClinic {
  readonly site = SITE;
  /** رابط واتساب محسوب مسبقاً */
  readonly onlineUrl = ONLINE_URL;
}
