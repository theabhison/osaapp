import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
export interface Paper {
  id?: number;
  title: string;
  type: 'objective' | 'descriptive';
}
@Injectable({
  providedIn: 'root'
})
export class PaperService {

  private apiUrl = 'http://localhost:3000/papers'; // Replace with your backend API URL

  constructor(private http: HttpClient, public router: Router) {}

  getPapers(): Observable<Paper[]> {
    return this.http.get<Paper[]>(this.apiUrl);
  }

  getPaper(id: number): Observable<Paper> {
    return this.http.get<Paper>(`${this.apiUrl}/${id}`);
  }

  addPaper(paper: Paper): Observable<Paper> {
    return this.http.post<Paper>(this.apiUrl, paper);
  }

  updatePaper(id: number, paper: Paper): Observable<Paper> {
    return this.http.put<Paper>(`${this.apiUrl}/${id}`, paper);
  }

  deletePaper(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
