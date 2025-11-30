import { Component } from '@angular/core';
import { AuthlogService } from '../../../services/authlog.service';
import { UserauthserviceService } from '../../../services/userauthservice.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { RegisteruserviewComponent } from '../registeruserview/registeruserview.component';

@Component({
  selector: 'app-activateuser',
  standalone: false,
  templateUrl: './activateuser.component.html',
  styleUrl: './activateuser.component.scss'
})
export class ActivateuserComponent {

  activeUserEmail: string = 'Not Available';
  totalUserCount: number = 0;
  activeUserCount: number = 0;
  activeUsers: any[] = [];

  constructor(
    public authService: AuthlogService,
    private userAuthService: UserauthserviceService,
    private toastMsg: ToastrService,
    private dialog: MatDialog
  ) {
    this.getActiveUsers();
  }

  getActiveUsers() {
    try {
      const activeUsersEmails = this.userAuthService.getActiveUsersEmails();
      const allUsers = this.userAuthService.getUserData() || [];

      // Filter active users
      this.activeUsers = allUsers.filter(user => activeUsersEmails.includes(user.email));
      this.activeUserCount = this.activeUsers.length;
      this.totalUserCount = allUsers.length;

      this.activeUserEmail = this.activeUsers.length > 0 ? this.activeUsers[0].email : 'Not Available';
    }
    catch (error) {
      console.error('Error fetching active users:', error);
      this.toastMsg.error('Failed to load active users.');
    }
  }

  openDialogBox(user: any) {
    this.dialog.open(RegisteruserviewComponent, {
      width: '500px',
      data: user
    });
  }

}
