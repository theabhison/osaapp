import { CanActivateFn, Router } from '@angular/router';
import { AdminService } from '../useradmin/services/admin.service';
import { inject } from '@angular/core';
import { UserauthserviceService } from '../services/userauthservice.service';
import { ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(UserauthserviceService);
  const router = inject(Router);
  const toaster=inject(ToastrService);

  if (authService.isAuthenticated()) {
    return true;
  }
   else {
    toaster.info("You have to Login...")
    router.navigate(['/signin']);
    return false;
  }

};
