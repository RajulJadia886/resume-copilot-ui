import { Component } from '@angular/core';

import { ResumeUploadComponent } from './components/resume-upload/resume-upload';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ResumeUploadComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}