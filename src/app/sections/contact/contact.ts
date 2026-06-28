import { ChangeDetectionStrategy, Component, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SITE } from '../../core/site-data';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly platformId = inject(PLATFORM_ID);
  readonly site = SITE;
  readonly submitted = signal(false);

  private readonly fb = new FormBuilder();
  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0-9]{9}$/)]],
    email: ['', [Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, phone, message } = this.form.value;
    const text = `مرحباً، أنا ${name} (${phone})\n${message}`;
    const url = `https://wa.me/${this.site.whatsapp}?text=${encodeURIComponent(text)}`;

    // Guard for SSR: window.open is browser-only
    if (isPlatformBrowser(this.platformId)) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }

    this.submitted.set(true);
    this.form.reset();
  }
}
