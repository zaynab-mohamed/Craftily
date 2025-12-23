import { Injectable, inject } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { AuthTokenService } from '../api/auth-token.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  private readonly tokenService = inject(AuthTokenService);
  private readonly router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    const allowed: string[] = route.data?.['roles'] ?? [];
    const role = this.tokenService.role();

    // If no role in token, send user to select-role so they can pick one
    if (!role) {
      return this.router.parseUrl('/select-role');
    }

    if (allowed.length === 0) return true;

    const lower = role.toString().toLowerCase();
    const ok = allowed.some((r) => r.toString().toLowerCase() === lower);
    return ok ? true : this.router.parseUrl('/');
  }
}
