import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { VisibleService } from '../../../services/visible.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { Router } from '@angular/router';
import { AuthlogService } from '../../../services/authlog.service';
import { ToastrService } from 'ngx-toastr';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
interface RegisterUser {
  email: string;
  password: string;
}


@Component({
  selector: 'app-adminlogin',
  standalone: false,
  templateUrl: './adminlogin.component.html',
  styleUrl: './adminlogin.component.scss'
})
export class AdminloginComponent implements OnInit {
  isLoading = false;
  signIn!: FormGroup;
  submitted = false;
  hide = true;
  isAdmin: boolean = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private authService: AuthlogService,
    public dialogRef: MatDialogRef<AdminloginComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.isAdmin = data.isAdmin || false;
  }

  ngOnInit() {
    this.initializeForm();
    this.addDefaultAdminUser();
  }

  private initializeForm() {
    this.signIn = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.signIn.invalid) {
      this.toastr.error('Please enter a valid email and password', 'Error', {
        positionClass: 'toast-bottom-right',
      });
      return;
    }

    const { email, password } = this.signIn.value;

    setTimeout(() => {
      this.login(email, password);
    }, 1000);
    this.isLoading = true;
  }

  login(email: string, password: string) {
    const user = this.authService.authenticateUser(email, password, this.isAdmin);

    if (user) {
      this.authService.setLoggedInUser(user);
      this.toastr.success('Login successful!', 'Success', {
        positionClass: 'toast-top-right',
      });
      this.isLoading = false;
      this.dialogRef.close();
      this.router.navigateByUrl(this.isAdmin ? 'useradmin/mainpanel/home' : 'useradmin/mainpanel/home');
    } else {
      this.isLoading = false;
      this.toastr.error('Invalid email or password', 'Error', {
        positionClass: 'toast-top-right',
      });
    }
  }

  private addDefaultAdminUser() {
    this.authService.addDefaultAdmin();
  }

  closeDialog(): void {
    this.dialogRef.close();
  }
}
