import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserauthserviceService {


  private authStateSubject = new BehaviorSubject<boolean>(this.isAuthenticated());
  authState$ = this.authStateSubject.asObservable();
  //current user
  private currentUserSubject = new BehaviorSubject<any>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  //activaed acc
  private activationRequestsSubject = new BehaviorSubject<any[]>(this.getActivationRequests());
  activationRequests$ = this.activationRequestsSubject.asObservable();

 // Add new subject for user data changes
  private userDataSubject = new BehaviorSubject<any[]>(this.getUserData() || []);
  userData$ = this.userDataSubject.asObservable();
    //deactivated
  private accountDeactivationSubject = new BehaviorSubject<string | null>(null);
  accountDeactivation$ = this.accountDeactivationSubject.asObservable();

  clearActivationRequest: any;

 constructor(private router: Router, private toastMsg: ToastrService) {
   this.updateCurrentUser();
 }

 toggleUserActivation(token: string, isActive: boolean): void {
  let registrations = this.getUserData();
  if (registrations) {
    const userIndex = registrations.findIndex((u: any) => u.token === token);
    if (userIndex !== -1) {
      registrations[userIndex].isActive = isActive;
      registrations[userIndex].activationRequested = false;
      localStorage.setItem('userRegistrations', JSON.stringify(registrations));
      this.userDataSubject.next([...registrations]);

      // If deactivating, notify and logout if currently logged in
      if (!isActive) {
        const activeUsers = JSON.parse(localStorage.getItem('activeUsers') || '[]');
        if (activeUsers.includes(token)) {
          this.logoutUserByToken(token);
          this.accountDeactivationSubject.next(token); // Broadcast deactivation
        }
      }

      this.showNotification(`User ${isActive ? 'activated' : 'deactivated'} successfully!`, 'success');
    }
  }
}

private logoutUserByToken(token: string): void {
  let activeUsers = JSON.parse(localStorage.getItem('activeUsers') || '[]');
  activeUsers = activeUsers.filter((t: string) => t !== token);
  localStorage.setItem('activeUsers', JSON.stringify(activeUsers));

  if (this.getToken() === token) {
    localStorage.removeItem('userToken');
    this.updateAuthState(false);
    this.updateCurrentUser();
  }
}



// New method to request account activation
requestActivation(email: string): void {
  let registrations = this.getUserData();

  if (registrations) {
    const userIndex = registrations.findIndex((u: any) => u.email === email);
    if (userIndex !== -1 && !registrations[userIndex].isActive) {
      registrations[userIndex].activationRequested = true;

      localStorage.setItem('userRegistrations', JSON.stringify(registrations));
      this.userDataSubject.next([...registrations]);
      // this.showNotification("Activation request sent to admin!", 'success');
    }
  }
}



getActivationRequests(): any[] {
  const registrations = this.getUserData() || [];
  return registrations.filter((u: any) => u.activationRequested);
}


  showNotification(message: string, type: 'success' | 'error' | 'info' = 'info'): void {
    const config = { timeOut: 3000 };
    switch (type) {
      case 'success':
        this.toastMsg.success(message, '', config);
        break;
      case 'error':
        this.toastMsg.error(message, '', config);
        break;
      case 'info':
      default:
        this.toastMsg.info(message, '', config);
        break;
    }
  }



registerUser(userData: any): void {
  const existingData = localStorage.getItem('userRegistrations');
  let registrations = existingData ? JSON.parse(existingData) : [];
  const userExists = registrations.some((user: any) => user.email === userData.email);

  if (userExists) {
    this.showNotification("Email already exists!", 'error');
    this.router.navigate(['signup']);
  } else {
    const dummyToken = 'dummy-token-' + Math.floor(Math.random() * 1000000000);
    const registrationData = {
      ...userData,
      token: dummyToken,
      isActive: true, // Default to active for new users
      activationRequested: false,
      registrationDate: new Date().toISOString()
    };
    registrations.push(registrationData);
    localStorage.setItem('userRegistrations', JSON.stringify(registrations));
    this.userDataSubject.next([...registrations]);
    // this.showNotification("Registration Successful!", 'success');
    this.toastMsg.success('Registration Successful', '', { timeOut: 3000 });
    this.router.navigate(['signin']);
  }
}

// Modified loginUser to handle only active accounts
loginUser(email: string, password: string): boolean {
  const storedData = localStorage.getItem('userRegistrations');
  if (storedData) {
    const registrations = JSON.parse(storedData);
    const user = registrations.find((user: any) => user.email === email && user.password === password);

    if (user) {
      if (user.isActive) {
        let activeUsers = JSON.parse(localStorage.getItem('activeUsers') || '[]');
        if (!activeUsers.includes(user.token)) {
          activeUsers.push(user.token);
          localStorage.setItem('activeUsers', JSON.stringify(activeUsers));
        }
        localStorage.setItem('userToken', user.token);
        this.updateAuthState(true);
        this.updateCurrentUser();
        this.router.navigate(['/']);
        return true;
      }
    }
  }
  return false;
}

  logout(): void {
    const userToken = this.getToken();
    if (userToken) {
      let activeUsers = JSON.parse(localStorage.getItem('activeUsers') || '[]');
      activeUsers = activeUsers.filter((token: string) => token !== userToken);
      localStorage.setItem('activeUsers', JSON.stringify(activeUsers));
    }
    localStorage.removeItem('userToken');
    this.updateAuthState(false);
    this.updateCurrentUser();
    // this.showNotification("Logged out successfully!", 'success');
    this.toastMsg.success('Logout Successfully!');
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return localStorage.getItem('userToken');
  }

  getUserData(): any[] | null {
    const storedData = localStorage.getItem('userRegistrations');
    return storedData ? JSON.parse(storedData) : null;
  }

  getActiveUsersCount(): number {
    const activeUsers = JSON.parse(localStorage.getItem('activeUsers') || '[]');
    return activeUsers.length;
  }

  getActiveUsersEmails(): string[] {
    const activeUsers = JSON.parse(localStorage.getItem('activeUsers') || '[]');
    const userData = this.getUserData();
    if (userData) {
      return activeUsers.map((token: string) => {
        const user = userData.find((user: any) => user.token === token);
        return user?.email || '';
      }).filter((email: string) => email !== '');
    }
    return [];
  }

  private updateAuthState(isAuthenticated: boolean): void {
    this.authStateSubject.next(isAuthenticated);
  }

  private updateCurrentUser(): void {
    const token = this.getToken();
    const userData = this.getUserData();
    if (token && userData) {
      const currentUser = userData.find((user: any) => user.token === token);
      this.currentUserSubject.next(currentUser || null);
    } else {
      this.currentUserSubject.next(null);
    }
  }

  getUserEmail(): string {
    const token = this.getToken();
    const userData = this.getUserData();
    if (token && userData) {
      const currentUser = userData.find((user: any) => user.token === token);
      return currentUser?.email || '';
    }
    return '';
  }

  deleteUser(userToken: string): void {
    let registrations = this.getUserData();
    if (registrations) {
      registrations = registrations.filter((user: any) => user.token !== userToken);
      localStorage.setItem('userRegistrations', JSON.stringify(registrations));

      let activeUsers = JSON.parse(localStorage.getItem('activeUsers') || '[]');
      activeUsers = activeUsers.filter((token: string) => token !== userToken);
      localStorage.setItem('activeUsers', JSON.stringify(activeUsers));

      this.showNotification("User deleted successfully!", 'success');
      if (this.getToken() === userToken) {
        this.logout();
      }
    }
  }

  updateUser(userData: any): void {
    let registrations = this.getUserData();
    if (registrations) {
      const index = registrations.findIndex((user: any) => user.token === userData.token);

      if (index !== -1) {
        const emailExists = registrations.some((user: any, i: number) =>
          user.email === userData.email && i !== index
        );

        if (emailExists) {
          this.showNotification("This email is already in use by another user!", 'error');
          return;
        }

        registrations[index] = { ...registrations[index], ...userData };
        localStorage.setItem('userRegistrations', JSON.stringify(registrations));

        if (this.getToken() === userData.token) {
          this.updateCurrentUser();
        }

        // Emit updated user data
        this.userDataSubject.next([...registrations]);

        this.showNotification("User updated successfully!", 'success');
      } else {
        this.showNotification("User not found!", 'error');
      }
    } else {
      this.showNotification("No user data available!", 'error');
    }
  }
  getUserDataObservable() {
    return this.userData$;
  }
}
