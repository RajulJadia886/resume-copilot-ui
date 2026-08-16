import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { CreateResumeRequest } from "../models/create-resume-request";
import { Observable } from "rxjs";
import { Resume } from "../models/resume";

@Injectable({
    providedIn:'root'
})
export class ResumeService{
    private readonly http = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:5153/api/Resume';

    createResume(
    request: CreateResumeRequest
  ): Observable<Resume> {

    return this.http.post<Resume>(
      this.apiUrl,
      request
    );
  }

  getResume(id: number): Observable<Resume> {

    return this.http.get<Resume>(
      `${this.apiUrl}/${id}`
    );
  }
  uploadResume(file: File) {

  const formData = new FormData();

  formData.append('file', file);

  return this.http.post<{
    fileName: string;
    contentType: string;
    fileSize: number;
    path: string;
  }>(
    `${this.apiUrl}/upload`,
    formData
  );
}
}