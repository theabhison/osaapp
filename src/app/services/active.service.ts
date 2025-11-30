import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
interface User {
  email: string;
  isActive: boolean;
  // Add other relevant user properties as needed
}

@Injectable({
  providedIn: 'root'
})
export class ActiveService {

  private usersKey = 'userRegistration';
  private activeUsersCountSubject = new BehaviorSubject<number>(0);
  activeUsersCount$ = this.activeUsersCountSubject.asObservable();

  constructor() {
    this.updateActiveUsersCount(); // Initialize count on service creation
  }


  private getUsers(): User[] {
    const storedUsers = localStorage.getItem(this.usersKey);
    if (storedUsers) {
      try {
        return JSON.parse(storedUsers);
      } catch (error) {
        console.error('Error parsing user data from local storage:', error);
        return [];
      }
    }
    return [];
  }

  /**
   * Saves the user data to local storage.
   * @param users An array of User objects to be saved.
   */
  private saveUsers(users: User[]): void {
    try {
      localStorage.setItem(this.usersKey, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving user data to local storage:', error);
    }
  }


  public updateActiveUsersCount(): void {
    const users = this.getUsers();
    const activeUsersCount = users.filter(user => user.isActive).length;
    this.activeUsersCountSubject.next(activeUsersCount);
  }

    /**
   * Gets the count of all users.
   * @returns the number of users.
   */
    getTotalUsersCount(): number {
      const users = this.getUsers();
      return users.length;
    }


  /**
   * Updates a user's active status and saves to local storage.
   * @param userEmail The email of the user to update.
   * @param isActive The new active status.
   */
  updateUserActiveStatus(userEmail: string, isActive: boolean): void {
    const users = this.getUsers();
    const userIndex = users.findIndex(user => user.email === userEmail);
    if (userIndex > -1) {
      users[userIndex].isActive = isActive;
      this.saveUsers(users);
      this.updateActiveUsersCount(); // Recalculate and emit the count
    } else {
      console.warn(`User with email ${userEmail} not found.`);
    }
  }
}
