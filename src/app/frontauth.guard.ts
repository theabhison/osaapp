import { CanActivateFn, Router } from '@angular/router';
import { AuthlogService } from './services/authlog.service';
import { inject } from '@angular/core';

export const frontauthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthlogService);
   const router = inject(Router);

   if (authService.isLoggedIn()) {
     return true;
   } else {
     router.navigate(['signin']);
     return false;
   }
};
