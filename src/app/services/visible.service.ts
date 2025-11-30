import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VisibleService {

  constructor() { }



  private isVisible = new BehaviorSubject<boolean>(true); // Initial state
  public navbarVisibility$ = this.isVisible.asObservable(); // Observable for components to subscribe

  hideNavbar() {
    this.isVisible.next(false);
  }

  showNavbar() {
    this.isVisible.next(true);
  }
}
