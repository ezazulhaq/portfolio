import {
  Component,
  inject,
  ViewChild,
  ElementRef,
  AfterViewChecked,
  HostListener,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DigitalTwinService } from './digital-twin.service';
import { ResumeDownloadService } from '../resume/resume-download.service';

@Component({
  selector: 'app-digital-twin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './digital-twin.component.html',
  styleUrl: './digital-twin.component.scss',
})
export class DigitalTwinComponent implements AfterViewChecked {
  protected readonly twinService = inject(DigitalTwinService);
  protected readonly resumeDownload = inject(ResumeDownloadService);
  private readonly platformId = inject(PLATFORM_ID);

  @ViewChild('chatScrollContainer') private scrollContainer?: ElementRef<HTMLDivElement>;
  @ViewChild('messageInput') private messageInputField?: ElementRef<HTMLTextAreaElement>;

  private shouldScrollToBottom = false;

  readonly chatInputControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.maxLength(200)],
  });

  readonly leadForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email, Validators.maxLength(150)],
    }),
    company: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(150)],
    }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(2000)],
    }),
    // Invisible honeypot field for automated bot mitigation
    website: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(200)],
    }),
  });

  starterPrompts = [
    { label: 'Agentic AI & RAG Experience', prompt: 'Tell me about your experience architecting Agentic AI systems and RAG pipelines.' },
    { label: 'GE Healthcare & APIGEE', prompt: 'What were your key accomplishments and architecture decisions for GE Healthcare at Genpact?' },
    { label: 'Core Banking at TCS', prompt: 'Tell me about the core banking implementations you led at TCS and your security achievements.' },
    { label: 'AuditAgent, Taqwa Tracker & VividSpend', prompt: 'Tell me about your projects: AuditAgent, The Taqwa Tracker, and VividSpend.' },
    { label: 'Hiring & Availability', prompt: 'Are you currently open for contract consulting or lead engineering roles, and how can we connect?' },
  ];

  @HostListener('window:keydown.escape')
  onEscape() {
    if (this.twinService.isOpen()) {
      this.twinService.closeChat();
    }
  }

  ngAfterViewChecked(): void {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }

  toggleChat(): void {
    this.twinService.toggleChat();
    if (this.twinService.isOpen()) {
      this.shouldScrollToBottom = true;
      setTimeout(() => {
        if (isPlatformBrowser(this.platformId)) {
          this.messageInputField?.nativeElement?.focus();
        }
      }, 200);
    }
  }

  closeChat(): void {
    this.twinService.closeChat();
  }

  resetChat(): void {
    this.twinService.resetChat();
    this.shouldScrollToBottom = true;
  }

  sendCurrentMessage(): void {
    const text = this.chatInputControl.value.trim();
    if (!text || this.chatInputControl.invalid || text.length > 200 || this.twinService.isLoading()) return;

    this.chatInputControl.setValue('');
    this.twinService.sendMessage(text);
    this.shouldScrollToBottom = true;
  }

  onTextareaKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendCurrentMessage();
    }
  }

  useStarterPrompt(prompt: string): void {
    this.twinService.sendMessage(prompt);
    this.shouldScrollToBottom = true;
  }

  toggleLeadForm(): void {
    if (this.twinService.showLeadForm()) {
      this.twinService.closeLeadForm();
    } else {
      this.twinService.openLeadForm();
      this.shouldScrollToBottom = true;
    }
  }

  async submitLeadForm(): Promise<void> {
    if (this.leadForm.invalid) {
      this.leadForm.markAllAsTouched();
      return;
    }

    const raw = this.leadForm.getRawValue();
    const success = await this.twinService.submitLead({
      name: raw.name.trim(),
      email: raw.email.trim(),
      company: raw.company.trim(),
      message: raw.message.trim(),
      website: raw.website,
      source: 'digital-twin-chat',
    });

    if (success) {
      this.leadForm.reset();
      this.shouldScrollToBottom = true;
    }
  }

  private scrollToBottom(): void {
    if (!isPlatformBrowser(this.platformId) || !this.scrollContainer) return;
    try {
      const el = this.scrollContainer.nativeElement;
      el.scrollTop = el.scrollHeight;
    } catch {
      // ignore
    }
  }

  /**
   * Validates and escapes URLs extracted from escaped markdown so only allowlisted schemes render.
   */
  private sanitizeMarkdownUrl(escapedUrl: string): string | null {
    const candidate = escapedUrl
      .replace(/&amp;/g, '&')
      .trim();

    if (/["'<>`\s]/.test(candidate)) {
      return null;
    }

    if (candidate === '/api/resume/pdf') {
      return candidate;
    }

    if (/^(mailto|tel):[^\s]+$/i.test(candidate)) {
      return candidate.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    }

    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.href.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
      }
    } catch {
      return null;
    }

    return null;
  }

  /**
   * Safe lightweight markdown formatter with full HTML attribute escaping & URL scheme allowlist
   */
  formatMarkdown(rawText: string): string {
    if (!rawText) return '';

    // 1. Escape all HTML characters including quotes before formatting
    let escaped = rawText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    // 2. Code blocks ```code```
    escaped = escaped.replace(
      /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g,
      '<pre class="chat-code-block"><code>$2</code></pre>'
    );

    // 3. Inline code `code`
    escaped = escaped.replace(/`([^`]+)`/g, '<code class="chat-inline-code">$1</code>');

    // 4. Bold **text**
    escaped = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    // 5. Italic *text*
    escaped = escaped.replace(/\*([^*]+)\*/g, '<em>$1</em>');

    // 6. Strict allowlisted Markdown links [text](url)
    escaped = escaped.replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, (_match, label: string, rawUrl: string) => {
      const safeHref = this.sanitizeMarkdownUrl(rawUrl);
      if (!safeHref) {
        return label;
      }
      if (safeHref === '/api/resume/pdf') {
        return `<a href="${safeHref}" download="Ezazul_Haq_Abdul_Resume.pdf" class="chat-link">${label} <i class="bi bi-file-earmark-arrow-down small"></i></a>`;
      }
      if (safeHref.startsWith('mailto:') || safeHref.startsWith('tel:')) {
        return `<a href="${safeHref}" class="chat-link">${label}</a>`;
      }
      return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer" class="chat-link">${label} <i class="bi bi-box-arrow-up-right small"></i></a>`;
    });

    // 7. Bullet lists
    escaped = escaped.replace(/(?:^|\n)[*-] (.+)/g, '<div class="chat-bullet">&bull; $1</div>');

    // 8. Paragraphs & line breaks
    escaped = escaped.replace(/\n\n/g, '<div class="chat-spacer"></div>');
    escaped = escaped.replace(/\n/g, '<br>');

    return escaped;
  }
}
