import { CanActivateFn, Router } from '@angular/router';
import { AuthlogService } from '../services/authlog.service';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthlogService);
  const router = inject(Router);


  if (authService.isLoggedIn()) {
    return true;
  } else {
    router.navigateByUrl('/useradmin/mainpanel/home');
    authService.showNotification('Please log in as an admin to access this page.', 'error');
    return false;
  }
};
