import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MembershipService {
 private api ="http://localhost:3000/addmembership";
  constructor( private http:HttpClient) { }


  getMembership():Observable<any>{
    return this.http.get(this.api)
  }

  postMembership(data:any){
    return this.http.post(this.api,data);
  }

  deleteMembership(data:any){
    return this.http.delete(`${this.api}/${data}`)
  }
}
