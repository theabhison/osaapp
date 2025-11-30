import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { UserauthserviceService } from '../../../services/userauthservice.service';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { RegisteruserviewComponent } from '../registeruserview/registeruserview.component';

@Component({
  selector: 'app-registeruser',
  standalone: false,
  templateUrl: './registeruser.component.html',
  styleUrl: './registeruser.component.scss'
})
export class RegisteruserComponent  implements OnInit, OnDestroy {
  userView: any[] = [];
  activeUserCount: number = 0;
  inactiveUserCount: number = 0;
  totalUserCount: number = 0;
  activationRequests: any[] = [];
  selectedUser: any = null;

  private deactivationSub!: Subscription;
  private authSubscription!: Subscription;

  constructor(
    public userAuthService: UserauthserviceService,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.refreshData();

    this.deactivationSub = this.userAuthService.accountDeactivation$.subscribe(token => {
      if (token && token === this.userAuthService.getToken()) {
        this.toastr.error('Your account has been deactivated by an admin!', 'Account Deactivated', {
          timeOut: 5000
        });
        this.router.navigate(['/sign-in']);
      }
    });

    this.authSubscription = this.userAuthService.userData$.subscribe(() => {
      this.refreshData();
    });
  }

  ngOnDestroy() {
    if (this.deactivationSub) this.deactivationSub.unsubscribe();
    if (this.authSubscription) this.authSubscription.unsubscribe();
  }

  loadUserData() {
    const storedData = this.userAuthService.getUserData();
    if (storedData) {
      this.userView = storedData.map((user: any) => ({
        ...user,
        isActive: user.isActive ?? true
      }));
      this.updateUserCounts();
      this.cdr.detectChanges();
    }
  }

  loadActivationRequests() {
    this.activationRequests = this.userAuthService.getActivationRequests();
    this.cdr.detectChanges();
  }

  toggleActivation(user: any, newStatus: string) {
    const isActive = newStatus === 'active';
    if (user.isActive === isActive) return;

    const action = isActive ? 'activate' : 'deactivate';
    if (confirm(`Are you sure you want to ${action} ${user.firstname} ${user.lastname}'s account?`)) {
      this.userAuthService.toggleUserActivation(user.token, isActive);
      if (this.selectedUser?.token === user.token) {
        this.selectedUser.isActive = isActive;
        if (!isActive) this.selectedUser = null;
      }
      this.refreshData();
    } else {
      this.cdr.detectChanges();
    }
  }

  updateUserCounts() {
    this.activeUserCount = this.userView.filter(user => user.isActive).length;
    this.inactiveUserCount = this.userView.filter(user => !user.isActive).length;
    this.totalUserCount = this.userView.length;
  }

  openDialogBox(user: any) {
    this.dialog.open(RegisteruserviewComponent, {
      width: '500px',
      data: user
    });
  }

  selectUser(user: any) {
    this.selectedUser = { ...user };
  }

  refreshData() {
    this.loadUserData();
    this.loadActivationRequests();
  }

  acceptRequest(request: any) {
    if (confirm(`Are you sure you want to activate ${request.firstname} ${request.lastname}'s account?`)) {
      this.userAuthService.toggleUserActivation(request.token, true);
      this.refreshData();
      this.toastr.success(`${request.firstname} ${request.lastname}'s account activated!`, 'Request Accepted', { timeOut: 3000 });
    }
  }

  deleteUser(user: any) {
    if (confirm(`Are you sure you want to delete ${user.firstname} ${user.lastname}'s profile?`)) {
      this.userAuthService.deleteUser(user.token);
      this.selectedUser = null;
      this.refreshData();
      this.toastr.warning('User profile deleted!', 'Deleted', { timeOut: 3000 });
    }
  }
}
