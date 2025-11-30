import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject } from 'rxjs';
import { ConfirmDialogComponent } from '../useradmin/components/confirm-dialog/confirm-dialog.component';

interface RegisterUser {
  email: string;
  password: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthlogService {
  isLoggIn$ = new BehaviorSubject<boolean>(false);

  constructor(
    private router: Router,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {}

  logout(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Are you sure you want to log out?' }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        localStorage.removeItem('loggedUser');
        this.toastr.success('You have been logged out!', 'Logout Successful');
        this.isLoggIn$.next(false);
        this.router.navigate(['/login']);
      }
    });
  }

  showNotification(message: string, type: 'success' | 'error' | 'info' = 'info'): void {
    switch (type) {
      case 'success':
        this.toastr.success(message);
        break;
      case 'error':
        this.toastr.error(message);
        break;
      case 'info':
      default:
        this.toastr.info(message);
        break;
    }
  }

  authenticateUser(email: string, password: string, isAdmin: boolean): RegisterUser | null {
    const localUsers = localStorage.getItem('users');
    if (!localUsers) return null;

    const users: RegisterUser[] = JSON.parse(localUsers);
    return users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    ) || null;
  }

  setLoggedInUser(user: RegisterUser): void {
    localStorage.setItem('loggedUser', JSON.stringify(user));
    this.isLoggIn$.next(true);
  }

  getLoggedInUser(): RegisterUser | null {
    const user = localStorage.getItem('loggedUser');
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getLoggedInUser();
  }

  addDefaultAdmin(): void {
    const defaultAdmin: RegisterUser = {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'admin',
    };

    const localUsers = localStorage.getItem('users');
    let registeredUsers: RegisterUser[] = localUsers ? JSON.parse(localUsers) : [];

    const exists = registeredUsers.some(user => user.email === defaultAdmin.email);
    if (!exists) {
      registeredUsers.push(defaultAdmin);
      localStorage.setItem('users', JSON.stringify(registeredUsers));
    }
  }
}
