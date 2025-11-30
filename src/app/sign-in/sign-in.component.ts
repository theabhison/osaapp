import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthlogService } from '../services/authlog.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { UserauthserviceService } from '../services/userauthservice.service';


interface User {
  email: string;
  password?: string | null;
  name: string;
}

@Component({
  selector: 'app-sign-in',
  standalone: false,
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.scss'
})
export class SignInComponent implements OnInit, OnDestroy {
  loginForm!: FormGroup;
  isLoading: boolean = false;
  private deactivationSub: Subscription | undefined;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private userAuthService: UserauthserviceService,
    private toast: ToastrService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Subscribe to account deactivation events
    this.deactivationSub = this.userAuthService.accountDeactivation$.subscribe(token => {
      if (token && token === this.userAuthService.getToken()) {
        // 10-second delay before showing deactivation message
        setTimeout(() => {
          this.toast.error('Your account has been deactivated by an admin!', 'Account Deactivated', {
            timeOut: 5000
          });
          this.router.navigate(['/sign-in']);
        }, 1000); // Changed from 1000ms to 10000ms (10 seconds)
      }
    });
  }

  ngOnDestroy(): void {
    if (this.deactivationSub) {
      this.deactivationSub.unsubscribe();
    }
  }

  onLogin(): void {
    this.isLoading = true;
    setTimeout(() => {
      const { email, password } = this.loginForm.value;
      const userData = this.userAuthService.getUserData();
      const user = userData?.find(u => u.email === email && u.password === password);

      if (user) {
        if (user.isActive) {
          if (this.userAuthService.loginUser(email, password)) {
            this.toast.success('Login Successful!', '', { timeOut: 3000 });
            this.router.navigate(['/']);
          }
        } else {
          this.isLoading = false;
          this.toast.error('Your account is deactivated!', '', { timeOut: 3000 });
          this.handleInactiveAccount(user, email);
        }
      } else {
        this.isLoading = false;
        this.toast.error('Invalid credentials!', '', { timeOut: 3000 });
      }
    }, 2000);
  }

  // New method to handle inactive account logic
  private handleInactiveAccount(user: any, email: string): void {
    if (!user.activationRequested) {
      if (confirm('Your account is inactive. Would you like to send an activation request to the admin?')) {
        this.userAuthService.requestActivation(email);
        this.toast.success('Activation request sent to admin!', '', { timeOut: 3000 });
      }
    } else {
      this.toast.info('Activation request already sent to admin!', '', { timeOut: 3000 });
    }
  }
}
