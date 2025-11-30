import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { UserauthserviceService } from '../../../services/userauthservice.service';
import { UpdateregisteruserComponent } from '../updateregisteruser/updateregisteruser.component';

@Component({
  selector: 'app-registeruserview',
  standalone: false,
  templateUrl: './registeruserview.component.html',
  styleUrl: './registeruserview.component.scss'
})
export class RegisteruserviewComponent implements OnInit, OnDestroy {
  userData: any;
  private userDataSubscription!: Subscription;

  constructor(
    public dialogRef: MatDialogRef<RegisteruserviewComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userAuthService: UserauthserviceService,
    private dialog: MatDialog
  ) {
    this.userData = data;
  }

  ngOnInit() {
    // Subscribe to user data changes
    this.userDataSubscription = this.userAuthService.userData$.subscribe(users => {
      const updatedUser = users.find(user => user.token === this.userData.token);
      if (updatedUser) {
        this.userData = { ...updatedUser };
      }
    });
  }

  ngOnDestroy() {
    // Clean up subscription
    if (this.userDataSubscription) {
      this.userDataSubscription.unsubscribe();
    }
  }

  closeModel() {
    this.dialogRef.close();
  }

  deleteUser() {
    const confirmation = confirm(`Are you sure you want to delete ${this.userData.firstname} ${this.userData.lastname}?`);
    if (confirmation) {
      this.userAuthService.deleteUser(this.userData.token);
      this.closeModel();
    }
  }

  openEditDialog() {
    const dialogRef = this.dialog.open(UpdateregisteruserComponent, {
      width: '600px',
      data: this.userData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.userData = { ...result }; // Update local data immediately
      }
    });
  }
}
