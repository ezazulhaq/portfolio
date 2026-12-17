import { Component, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ResumeDownloadService } from './resume-download.service';

@Component({
  selector: 'app-resume',
  imports: [],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.scss'
})
export class ResumeComponent {
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly resumeDownload = inject(ResumeDownloadService);

  printResume() {
    if (isPlatformBrowser(this.platformId)) {
      window.print();
    }
  }
}
