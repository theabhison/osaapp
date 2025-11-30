import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TestQuestionService {
 private api = "http://localhost:3000/testQuestion";

  constructor( private http: HttpClient) { }

  getAllQuestion():Observable<any>{
    return this.http.get(this.api);
  }

  getInterviewQuestions(interviewId: any): Observable<any> {
    const url = `${this.api}/${interviewId}`;
    return this.http.get<any>(url);
  }


  sendQuestion(data:any):Observable<any>{
  return this.http.post(this.api,data);
  }
}
