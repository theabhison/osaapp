import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class JobService {
   private api ="http://localhost:3000/jobCategories";
   private addjob="http://localhost:3000/addjobpost";

   private url ='http://localhost:3000/jobs';
  constructor(private http :HttpClient) { }

  getJobDetails():Observable<any> {
    return this.http.get(this.url);
  }

  getJob():Observable<any>{
    return this.http.get(this.api);
  }

  addjobpost(data:any){
 return this.http.post(this.addjob,data);
  }
}
