import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AddpremiumService {

  private api= "http://localhost:3000/addPerimum";

  status$ = new BehaviorSubject<string>("intiate interview");

  private employerStatusSubject = new BehaviorSubject<any>("initated Interview"); // initially empty object
  employerStatus$ = this.employerStatusSubject.asObservable();

  constructor(private http:HttpClient) {}

  // To update status
  updateEmployerStatus(employerId: string, status: string) {
    const currentStatus = this.employerStatusSubject.value;
    const updatedStatus = { ...currentStatus, [employerId]: status };
    this.employerStatusSubject.next(updatedStatus);
  }




  // To get current status for a particular employer
  getEmployerStatus(employerId: string) {
    return this.employerStatusSubject.value[employerId];
  }





  getPremium():Observable<any>{
    return this.http.get(this.api);
  }

  addPremiumPackages(data:any){
    return this.http.post(this.api,data);
  }


  deleteCompanyData(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api}/${id}`);
  }

  getEmployerById(id: any) {
    return this.http.get<any>(`${this.api}/${id}`); // get existing employer
  }

  updateEmployer(id: any, data: any): Observable<any> {
    return this.http.put(`${this.api}/${id}`, data); // update existing employer
  }


}
