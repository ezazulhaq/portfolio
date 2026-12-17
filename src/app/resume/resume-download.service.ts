import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RESUME_DOWNLOAD_FILENAME } from '../../shared/resume-data';

@Injectable({
  providedIn: 'root',
})
export class ResumeDownloadService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly downloadUrl = '/api/resume/pdf';
  readonly downloadFilename = RESUME_DOWNLOAD_FILENAME;
  readonly isDownloading = signal<boolean>(false);
  readonly downloadError = signal<string | null>(null);

  async triggerDownload(event?: Event): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (event) {
      event.preventDefault();
    }

    // Close mobile sidebar drawer if open
    document.body.classList.remove('mobile-nav-active');

    if (this.isDownloading()) {
      return;
    }

    this.isDownloading.set(true);
    this.downloadError.set(null);

    try {
      const response = await fetch(this.downloadUrl, {
        method: 'GET',
        headers: {
          Accept: 'application/pdf',
        },
      });

      if (!response.ok) {
        throw new Error('Resume PDF could not be generated.');
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);

      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = this.downloadFilename;
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 1500);
    } catch (err) {
      console.error('Resume download failed:', err);
      this.downloadError.set(
        'Unable to download the PDF right now. You can use "Print / Save Summary" as a fallback.'
      );
      setTimeout(() => {
        this.downloadError.set(null);
      }, 6000);
    } finally {
      this.isDownloading.set(false);
    }
  }
}
