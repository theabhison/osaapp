import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../../useradmin/services/notification.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notificationboard',
  standalone: false,
  templateUrl: './notificationboard.component.html',
  styleUrl: './notificationboard.component.scss'
})
export class NotificationboardComponent implements OnInit {
  message: string = '';
  isMessage: boolean = false;
  isDefaultMessage: boolean = true;

  constructor(private notify: NotificationService, private router: Router) {}

  ngOnInit() {
    this.notify.messageObservable.subscribe((res) => {
      this.message = res;
      this.isMessage = true;

      if (!this.isDefaultMessage) {
        setTimeout(() => {
          this.router.navigate(['/sign-in']);
          this.isMessage = false;
        }, 3000);
      }
      this.isDefaultMessage = false;
    });
  }
}
