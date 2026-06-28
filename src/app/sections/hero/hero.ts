import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DOCTOR_IMAGES, HERO_ACTIONS, SITE } from '../../core/site-data';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  readonly site = SITE;
  readonly doctorImage = DOCTOR_IMAGES.hero;
  readonly actions = HERO_ACTIONS;
}
