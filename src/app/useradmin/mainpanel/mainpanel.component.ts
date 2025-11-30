import { Component, OnDestroy, OnInit } from '@angular/core';
import { VisibleService } from '../../services/visible.service';

@Component({
  selector: 'app-mainpanel',
  standalone: false,
  templateUrl: './mainpanel.component.html',
  styleUrl: './mainpanel.component.scss',
})
export class MainpanelComponent implements OnInit, OnDestroy {

  status:boolean=false;
  adminUser: any;
  constructor(private navservices: VisibleService) {}
  ngOnDestroy(): void {
    this.navservices.showNavbar();
  }
  ngOnInit(): void {
    this.navservices.hideNavbar();

    const local = localStorage.getItem('adminLogged');
    if (local) {
      const user = JSON.parse(local);
      this.adminUser = user.username;
      this.status=true;
    }
  }
}
