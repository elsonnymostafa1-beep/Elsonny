import { Component } from '@angular/core';
import { NAV_LINKS, SITE } from '../../core/site-data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly site = SITE;
  readonly navLinks = NAV_LINKS;
  readonly year = new Date().getFullYear();
}
