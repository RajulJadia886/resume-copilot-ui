import { Component, inject, signal } from '@angular/core';

import { ResumeService } from '../../services/resume.service';

@Component({
  selector: 'app-resume-upload',
  standalone: true,
  templateUrl: './resume-upload.html',
  styleUrl: './resume-upload.css'
})
export class ResumeUploadComponent {

  private readonly resumeService = inject(ResumeService);

  selectedFile = signal<File | null>(null);
  uploadedFileName = signal('');
  errorMessage = signal('');
  successMessage = signal('');

  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowedTypes.includes(file.type)) {
      this.errorMessage.set(
        'Only PDF and DOCX files are supported.'
      );

      this.selectedFile.set(null);
      return;
    }

    this.errorMessage.set('');
    this.selectedFile.set(file);
    this.uploadedFileName.set(file.name);
  }

  uploadResume(): void {

    const file = this.selectedFile();

    if (!file) {
      this.errorMessage.set(
        'Please select a resume first.'
      );

      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    this.resumeService.uploadResume(file)
      .subscribe({
        next: response => {

          console.log('Upload successful:', response);

          this.successMessage.set(
            `Resume "${response.fileName}" uploaded successfully.`
          );
        },

        error: error => {

          console.error('Upload failed:', error);

          this.errorMessage.set(
            'Unable to upload the resume.'
          );
        }
      });
  }
}