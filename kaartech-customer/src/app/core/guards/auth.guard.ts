import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const a = inject(AuthService), r = inject(Router);
  return a.isLoggedIn() ? true : r.createUrlTree(['/login']);
};
export const loginGuard: CanActivateFn = () => {
  const a = inject(AuthService), r = inject(Router);
  return !a.isLoggedIn() ? true : r.createUrlTree(['/dashboard']);
};
