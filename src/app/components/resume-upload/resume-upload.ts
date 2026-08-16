import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-resume-upload',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './resume-upload.html',
  styleUrl: './resume-upload.css'
})
export class ResumeUploadComponent {

  private readonly resumeService = inject(ResumeService);

  fileName = '';
  content = '';

  savedResumeId = signal<number | null>(null);
  errorMessage = signal('');

  saveResume(): void {

    this.errorMessage.set('');
    this.savedResumeId.set(null);

    if (!this.fileName || !this.content) {
      this.errorMessage.set('Please enter the file name and resume content.');
      return;
    }

    this.resumeService.createResume({
      fileName: this.fileName,
      content: this.content
    }).subscribe({
      next: resume => {
        console.log(resume);
        this.savedResumeId.set(resume.id);
      },
      error: error => {
        console.error(error);
        this.errorMessage.set('Unable to save the resume.');
      }
    });
  }
}