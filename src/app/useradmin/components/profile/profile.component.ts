import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {

  adminLogin:any;
  isAdminActive:boolean=false;


  ngOnInit(): void {
  const local= localStorage.getItem('adminLogged');
  if(local){
    this.adminLogin= JSON.parse(local);
    this.isAdminActive=true;


  }else{
    this.isAdminActive=false;
  }

  }





}
