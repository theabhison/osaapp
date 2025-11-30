import { Component } from '@angular/core';
import { NotificationService } from '../../useradmin/services/notification.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { take } from 'rxjs';

@Component({
  selector: 'app-filter',
  standalone: false,
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent {
  message: string = '';
  activeSection: string | null = null;

  constructor(
    private notify: NotificationService,
    private toast: ToastrService,
    private router: Router
  ) {}

  notification(): void {
    this.notify.messageObservable.pipe(take(1)).subscribe((res) => {
      this.message = res;
      this.toast.info(this.message, 'Notification', {
        closeButton: true,
        disableTimeOut: true
      });
    });
  }

  openPanel(section: string): void {
    this.activeSection = this.activeSection === section ? null : section;
  }
}
