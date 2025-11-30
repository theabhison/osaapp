import { Component, OnInit, OnDestroy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { MatTableDataSource } from '@angular/material/table';

import { Subscription } from 'rxjs';
import { ActiveService } from '../../../services/active.service';

interface User {
  email: string;
  isActive: boolean;
  isAdmin?: boolean;
  firstname: string;
  lastname: string;
  isSelected?: boolean;
  password?: string | null;
  confirmpassword?: string | null;
  industryType?: string | null;
  companyType?: string | null;
  address?: string | null;
  country?: string | null;
  state?: string | null;
  city?: string | null;
  pinCode?: string | null;
  contactNumber?: string | null;
  contactPerson?: string | null;
  termsAndConditions?: boolean | null;
  receivePromotions?: boolean | null;
}

@Component({
  selector: 'app-userpanel',
  standalone: false,
  templateUrl: './userpanel.component.html',
  styleUrl: './userpanel.component.scss',
})
export class UserpanelComponent implements OnInit, OnDestroy {
  allUsers: User[] = [];
  selectedUser: string | null = null;
  selectedSpecificUser: User | null = null;
  isLoggedIn: boolean = false;
  currentUser: User | null = null;
  isAdminLoggedIn: boolean = false;

  loggedInarr: any[] = [];
  dataSourceLogin: MatTableDataSource<User>;
  dataSourceAdmin: MatTableDataSource<User>;

  activeUserCount: number = 0;
  inactiveUserCount: number = 0;
  private activeUserCountSubscription: Subscription | undefined;

  constructor(private toaster: ToastrService, private userService: ActiveService) { // Inject UserService
    this.dataSourceLogin = new MatTableDataSource<User>([]);
    this.dataSourceAdmin = new MatTableDataSource<User>([]);
  }

  ngOnInit(): void {
    this.loadUsersFromLocalStorage();
    this.checkLoginStatus();
    this.initActiveUserCount();




  }

  ngOnDestroy(): void {
    // Unsubscribe from the active user count subscription to prevent memory leaks
    if (this.activeUserCountSubscription) {
      this.activeUserCountSubscription.unsubscribe();
    }
  }

  initActiveUserCount(): void {
    // Subscribe to the activeUsersCount$ observable from the UserService
    this.activeUserCountSubscription = this.userService.activeUsersCount$.subscribe(count => {
      this.activeUserCount = count;
    });
  }

  loadUsersFromLocalStorage(): void {
    const userRegistrationData = localStorage.getItem('userRegistration');
    if (userRegistrationData) {
      try {
        this.allUsers = JSON.parse(userRegistrationData);
        this.allUsers.forEach(user => user.isSelected = false); // Initialize isSelected
        this.calculateUserCounts();
        this.dataSourceLogin = new MatTableDataSource<User>(this.allUsers);
        this.dataSourceAdmin = new MatTableDataSource<User>(this.allUsers);
        console.log('Loaded users from local storage:', this.allUsers);
      } catch (error) {
        console.error('Error parsing userRegistration data:', error);
        this.allUsers = [];
        this.dataSourceLogin = new MatTableDataSource<User>([]);
        this.dataSourceAdmin = new MatTableDataSource<User>([]);
        this.toaster.error('Error loading user data.');
      }
    } else {
      this.allUsers = [];
      this.dataSourceLogin = new MatTableDataSource<User>([]);
      this.dataSourceAdmin = new MatTableDataSource<User>([]);
    }
  }

  checkLoginStatus(): void {
    const loggedInData = localStorage.getItem('UserLoggedIn');
    if (loggedInData) {
      try {
        this.currentUser = JSON.parse(loggedInData);
        this.isLoggedIn = true;
        this.isAdminLoggedIn = !!this.currentUser?.isAdmin;
        console.log('User is logged in:', this.currentUser);
      } catch (error) {
        console.error('Error parsing UserLoggedIn data:', error);
        this.isLoggedIn = false;
        this.currentUser = null;
        this.isAdminLoggedIn = false;
        this.toaster.error('Error loading login status.');
      }
    } else {
      this.isLoggedIn = false;
      this.currentUser = null;
      this.isAdminLoggedIn = false;
    }
  }

  loginUser(email: string): void {
    const user = this.allUsers.find(u => u.email === email);
    if (user) {
      localStorage.setItem('UserLoggedIn', JSON.stringify(user));
      this.currentUser = user;
      this.isLoggedIn = true;
      this.isAdminLoggedIn = !!user.isAdmin;
      this.toaster.success(`Logged in as ${user.email}`);
    } else {
      this.toaster.error('User not found.');
    }
  }

  logoutUser(): void {
    localStorage.removeItem('UserLoggedIn');
    this.currentUser = null;
    this.isLoggedIn = false;
    this.isAdminLoggedIn = false;
    this.selectedUser = null;
    this.selectedSpecificUser = null;
    this.toaster.info('Logged out successfully.');
  }

  toggleUserStatus(user: User): void {
    const index = this.allUsers.findIndex(u => u.email === user.email);
    if (index !== -1) {
      this.allUsers[index].isActive = user.isActive;
      this.updateLocalStorage();
      this.calculateUserCounts();
      this.toaster.info(`${user.email} status updated to ${user.isActive ? 'Active' : 'Inactive'}`);
    }
  }

  loginSelectedUser(): void {
    if (this.selectedSpecificUser) {
      localStorage.setItem('UserLoggedIn', JSON.stringify(this.selectedSpecificUser));
      this.currentUser = this.selectedSpecificUser;
      this.isLoggedIn = true;
      this.isAdminLoggedIn = !!this.currentUser?.isAdmin;
      this.toaster.success(`Logged in as ${this.selectedSpecificUser.email}`);
    } else {
      this.toaster.warning('Please select a user first.');
    }
  }

  removeLoggedInUser(): void {
    localStorage.removeItem('UserLoggedIn');
    localStorage.removeItem('loggedInUserAddByAdmin');
    this.currentUser = null;
    this.isLoggedIn = false;
    this.isAdminLoggedIn = false;
    this.toaster.info('Logged in user removed.');
  }

  updateLocalStorage(): void {
    localStorage.setItem('loggedInUserAddByAdmin', JSON.stringify(this.allUsers));
  }

  updateUserInLocalStorage(): void {
    if (this.selectedSpecificUser) {
      const index = this.allUsers.findIndex(u => u.email === this.selectedSpecificUser?.email);
      if (index !== -1) {
        this.allUsers[index].isActive = this.selectedSpecificUser.isActive;
        this.saveUsersToLocalStorage(this.allUsers); // Use the new method
        this.userService.updateActiveUsersCount(); // Update via service
        this.toaster.info(`${this.selectedSpecificUser.email} status updated.`);
      }
    }
  }

  updateAdminStatus(user: User): void {
    const index = this.allUsers.findIndex(u => u.email === user.email);
    if (index !== -1) {
      this.allUsers[index].isAdmin = user.isAdmin;
      this.saveUsersToLocalStorage(this.allUsers); // Use the new method
      this.toaster.info(`${user.email} admin status updated to ${user.isAdmin ? 'Yes' : 'No'}`);
      if (this.currentUser?.email === user.email) {
        this.isAdminLoggedIn = !!user.isAdmin;
        if (this.isAdminLoggedIn) {
          this.toaster.success('You are now an administrator.');
        } else {
          this.toaster.warning('Your administrator privileges have been revoked.');
        }
        localStorage.setItem('loggedInUserAddByAdmin', JSON.stringify(this.currentUser));
      }
    }
  }

  calculateUserCounts(): void {
    this.inactiveUserCount = this.allUsers.filter(user => !user.isActive).length;
  }

  onUserSelectionChange(): void {
    // You can add logic here if you need to perform an action immediately
    // when a checkbox is checked or unchecked. For now, it just updates the model.
    console.log('User selection changed');
  }

  hasSelectedUsers(): boolean {
    return this.allUsers.some(user => user.isSelected);
  }

  activateSelectedUsers(): void {
    const selectedUsers = this.allUsers.filter(user => user.isSelected);
    if (selectedUsers.length > 0) {
      selectedUsers.forEach(user => {
        user.isActive = true;
        user.isSelected = false;
      });
      this.saveUsersToLocalStorage(this.allUsers); // Use the new method
      this.userService.updateActiveUsersCount();
      this.toaster.success(`${selectedUsers.length} users activated.`);
    } else {
      this.toaster.warning('No users selected to activate.');
    }
    this.ngOnInit();
  }

  deactivateSelectedUsers(): void {
    const selectedUsers = this.allUsers.filter(user => user.isSelected);
    if (selectedUsers.length > 0) {
      selectedUsers.forEach(user => {
        user.isActive = false;
        user.isSelected = false;
      });
      this.saveUsersToLocalStorage(this.allUsers); // Use the new method
      this.userService.updateActiveUsersCount();
      this.toaster.success(`${selectedUsers.length} users deactivated.`);
    } else {
      this.toaster.warning('No users selected to deactivate.');
    }

    this.ngOnInit();
  }

  deleteSelectedUsers(): void {
    const selectedUsers = this.allUsers.filter(user => user.isSelected);
    if (selectedUsers.length > 0) {
      const remainingUsers = this.allUsers.filter(user => !user.isSelected);
      this.allUsers = remainingUsers;
      this.saveUsersToLocalStorage(this.allUsers); // Use the new method
      this.userService.updateActiveUsersCount();
      this.toaster.success(`${selectedUsers.length} users deleted.`);
    } else {
      this.toaster.warning('No users selected to delete.');
    }
  }

  checkAdmin(): void {
    this.isAdminLoggedIn = !this.isAdminLoggedIn;
    this.toaster.info(`Admin Status: ${this.isAdminLoggedIn ? 'Yes' : 'No'}`);
  }

  // New method to update counts dynamically when a user's isActive changes
  onUserStatusChange(user: User): void {
    const index = this.allUsers.findIndex(u => u.email === user.email);
    if (index !== -1) {
      this.allUsers[index].isActive = user.isActive;
      this.saveUsersToLocalStorage(this.allUsers); // Use the new method
      this.userService.updateActiveUsersCount(); // Update via the service
      // Optionally, provide feedback to the user here if needed
      // this.toaster.info(`${user.email} status updated.`);
    }
  }

  private saveUsersToLocalStorage(users: User[]): void {
    try {
      localStorage.setItem('userRegistration', JSON.stringify(users));
    } catch (error) {
      console.error('Error saving users to local storage', error);
      this.toaster.error('Failed to save user data.');
    }
  }
}
