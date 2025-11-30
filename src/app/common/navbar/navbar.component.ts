import { Component, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { VisibleService } from '../../services/visible.service';
import { AuthlogService } from '../../services/authlog.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { UserauthserviceService } from '../../services/userauthservice.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit, OnDestroy {
  isLoggedIn: boolean = false;
  userEmail: string = '';
  isLoading: boolean = false;
  isCollapsed: boolean = true;
  isHidden: boolean = false;
  private authSubscription!: Subscription;
  private userSubscription!: Subscription;

  careerArr=[
    "Banking",
    "Capital Markets",
    "Communications, Media, and Information Services",
    "Consumer Goods and Distribution",
    "Education",
    "Energy, Resources, and Utilities",
    "Healthcare",
    "High Tech",
    "Insurance",
    "Life Sciences",
    "Manufacturing",
    "Public Services",
    "Retail",
    "Travel and Logistics"
  ]


  constructor(
    public authService: AuthlogService,
    public userAuthService: UserauthserviceService,
    private toastMsg: ToastrService,
    private renderer:Renderer2
  ) {}

  ngOnInit() {
    // Subscribe to authentication state changes
    this.authSubscription = this.userAuthService.authState$.subscribe(
      (isAuthenticated) => {
        this.isLoggedIn = isAuthenticated;
      }
    );

    // Subscribe to current user changes
    this.userSubscription = this.userAuthService.currentUser$.subscribe(
      (user) => {
        this.userEmail = user ? user.email : '';
      }
    );
  }

  ngOnDestroy() {
    // Clean up subscriptions to prevent memory leaks
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }

  toggleNavbar() {
    this.isCollapsed = !this.isCollapsed;
  }

  logoutWithSpinner() {
    this.isLoading = true;
    setTimeout(() => {
      this.userAuthService.logout();

      this.isLoading=false;
    }, 1000);
  }



  toggleTheme(event: any) {
    const darkMode = event.target.checked;
    if (darkMode) {
      this.renderer.addClass(document.body, 'dark-theme');
      this.renderer.removeClass(document.body, 'light-theme');
    } else {
      this.renderer.addClass(document.body, 'light-theme');
      this.renderer.removeClass(document.body, 'dark-theme');
    }
  }


}
