import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const roles = (route.data['roles'] as Array<'user' | 'admin'> | undefined) ?? [];
    const user = this.auth.user();

    if (user && roles.includes(user.role)) {
      return true;
    }

    this.router.navigateByUrl('/');
    return false;
  }
}
