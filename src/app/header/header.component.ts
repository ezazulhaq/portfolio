import { Component, inject } from '@angular/core';
import { ResumeDownloadService } from '../resume/resume-download.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  protected readonly resumeDownload = inject(ResumeDownloadService);
  currentYear = new Date().getFullYear();
}
