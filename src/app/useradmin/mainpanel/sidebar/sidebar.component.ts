import { Component, HostListener, inject } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { MatDialog } from '@angular/material/dialog';
import { UserpanelComponent } from '../../components/userpanel/userpanel.component';
import { ProfileComponent } from '../../components/profile/profile.component';
import { ToastrService } from 'ngx-toastr';
import { AuthlogService } from '../../../services/authlog.service';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import { Router } from '@angular/router';
import { AdminloginComponent } from '../../components/adminlogin/adminlogin.component';
import { AddpremiumComponent } from '../../components/addpremium/addpremium.component';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  isSidebarOpen = true; // Initially open


 open:boolean=false;
// Removed duplicate dialog declaration



  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }





  isMobileView: boolean =false;
  status:boolean=false;
  adminUser: any;
  isLoggingOut = false;
  constructor( public auth :AuthlogService , public toaster: ToastrService ,  private dialog: MatDialog,
    private router:Router) { }

  ngOnInit(): void {
    this.isMobileView = this.isMobile();


    // Initialize on component load
    const local = localStorage.getItem('adminLogged');
    if (local) {
      const user = JSON.parse(local);
      this.adminUser = user.username;
      this.status=true;
    }else{
      this.status=false;

    }
  }




  openDialog() {
    this.dialog.open(AddpremiumComponent, {

    });
  }

  isMobile(): boolean {
    return window.innerWidth < 768; // Adjust breakpoint as needed
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.isMobileView = this.isMobile(); // Update on window resize
  }

  openAdminLoginDialog(): void {
    this.dialog.open(AdminloginComponent, {
      width: '600px',
      data: { isAdmin: true }
    });
  }


  logout() {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Are you sure you want to log out?' }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        localStorage.removeItem('loggedUser');
        this.auth.logout();
        this.toaster.success('You have been logged out!', 'Logout Successful');
        this.router.navigateByUrl('/useradmin/mainpanel/home');
      }
    });
  }

}
