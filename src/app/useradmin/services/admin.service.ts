import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService implements OnInit {

 show$= new BehaviorSubject<boolean>(false);

  adminAdd(data:any){
    return this.http.post("http://localhost:3000/adminUser",data);

  }


  private isAdminLoggedIn = false;

  constructor(private router: Router,private http:HttpClient) {

    this.isAdminLoggedIn = !!localStorage.getItem('adminLogged'); // Or sessionStorage
  }
  ngOnInit(): void {
    this.isAdminLoggedIn = !!localStorage.getItem('adminLogged');
  }

  isAdminAuthenticated(): boolean {




    return !!localStorage.getItem('adminLogged');
  }

  adminLogin(token: string): void {
    localStorage.setItem('adminLogged', token);
    this.isAdminLoggedIn = true;
  }

  adminLogout(): void {
    localStorage.removeItem('adminLogged');
    this.isAdminLoggedIn = false;
    this.router.navigate(['/useradmin/login']);
  }


  checkAdminToken(): Promise<boolean> {
    return new Promise((resolve) => {

      setTimeout(() => {
        const token = localStorage.getItem('adminLogged');
        this.isAdminLoggedIn = !!token;
        resolve(this.isAdminLoggedIn);
      }, 100);
    });
  }


  getEmployers():object{
    const local = localStorage.getItem("userDetails");
    if(local != null){
      const employers= JSON.parse(local);
     return employers;
    }
    return {};

  }


  getActiveUsers(): Observable<string[]> {

    const mockActiveUsers = ['user1', 'user3', 'user5'];
    return of(mockActiveUsers);
  }
}
