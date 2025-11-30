import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { interval, map, Observable } from 'rxjs';
import { NotificationService } from '../../useradmin/services/notification.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',

})
export class HeaderComponent implements OnInit {
  message: string = '';
  isMessage: boolean = false;

  constructor(private notify: NotificationService, private router: Router) {}

  ngOnInit() {
    this.notify.messageObservable.subscribe((res) => {
      this.message = res;
      this.isMessage = true;
    });
  }

  onSearch() {
    this.router.navigate(['/jobs']);
  }

}
