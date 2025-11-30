import { Component } from '@angular/core';
import { AuthlogService } from '../../../services/authlog.service';
import { UserauthserviceService } from '../../../services/userauthservice.service';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { CoursesService } from '../../../services/courses.service';
import { AdminloginComponent } from '../adminlogin/adminlogin.component';

@Component({
  selector: 'app-adminheader',
  standalone: false,
  templateUrl: './adminheader.component.html',
  styleUrl: './adminheader.component.scss'
})
export class AdminheaderComponent {
  isLoggingOut = false;
  userCount: number = 0;
  userLogin: number = 0;

  constructor(
    public authService: AuthlogService,
    private userAuthService: UserauthserviceService,
    private dialog: MatDialog,
    private toastMsg: ToastrService,
    private coursesService: CoursesService
  ) {}

  ngOnInit() {
    this.checkAdminLoginStatus();
  }

  checkAdminLoginStatus() {
    const interval = setInterval(() => {
      if (!this.authService.isLoggedIn()) {
        this.toastMsg.info('Login Please....', '', {});
      } else {
        clearInterval(interval);
      }
    }, 10000);
  }


  getUserEmail(): string {
    return this.authService.getLoggedInUser()?.email || 'Not Available';
  }

  openAdminLoginDialog(): void {
    this.dialog.open(AdminloginComponent, {
      width: '600px',
      data: { isAdmin: true },
    });
  }

  logout() {
    this.isLoggingOut = true;
    setTimeout(() => {
      this.isLoggingOut = false;
      this.authService.logout();
    }, 3000);
    this.toastMsg.success('Logout successful!', '', {
      positionClass: 'toast-top-center',
    });
  }

}
