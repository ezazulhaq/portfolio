import { Component, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly platformId = inject(PLATFORM_ID);

  readonly contactForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, Validators.maxLength(150)],
    }),
    subject: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(150)],
    }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(2000)],
    }),
    // Invisible honeypot field for automated bot filtering
    website: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(200)],
    }),
  });

  submittedSnapshot = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  isSubmitting = false;
  isSubmitted = false;
  copySuccess = false;
  errorMessage = '';

  async onSubmit(): Promise<void> {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.errorMessage = 'Please complete all required fields with a valid email address.';
      return;
    }

    const raw = this.contactForm.getRawValue();
    const name = raw.name.trim();
    const email = raw.email.trim();
    const subject = raw.subject.trim();
    const message = raw.message.trim();

    if (!name || !email || !subject || !message) {
      this.errorMessage = 'Please complete all required fields before submitting.';
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;
    this.submittedSnapshot = { name, email, subject, message };

    if (!isPlatformBrowser(this.platformId)) {
      this.isSubmitting = false;
      return;
    }

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: raw.website,
          source: 'contact-form',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        this.errorMessage =
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to send your message right now. Please try emailing directly.';
        return;
      }

      this.isSubmitted = true;
    } catch {
      this.errorMessage = 'Network error while sending your message. Please try again or email directly.';
    } finally {
      this.isSubmitting = false;
    }
  }

  openEmailClient(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const to = 'ezazulhaq.it@gmail.com';
    const subject = encodeURIComponent((this.submittedSnapshot.subject || 'Portfolio Inquiry').slice(0, 150));
    const body = encodeURIComponent(
      `Hello Ezazul,\n\nName: ${this.submittedSnapshot.name}\nEmail: ${this.submittedSnapshot.email}\n\nMessage:\n${this.submittedSnapshot.message}\n`.slice(
        0,
        1800
      )
    );
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  }

  copyDetails(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const text = `From: ${this.submittedSnapshot.name} (${this.submittedSnapshot.email})\nSubject: ${this.submittedSnapshot.subject}\nMessage:\n${this.submittedSnapshot.message}`;
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        this.copySuccess = true;
        setTimeout(() => (this.copySuccess = false), 3000);
      });
    }
  }

  resetForm(): void {
    this.contactForm.reset();
    this.submittedSnapshot = { name: '', email: '', subject: '', message: '' };
    this.isSubmitted = false;
    this.isSubmitting = false;
    this.errorMessage = '';
    this.copySuccess = false;
  }
}
