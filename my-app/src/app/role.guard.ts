// import { ActivatedRouteSnapshot, Router } from '@angular/router';
// import { AuthService } from './auth.service';
// import { Injectable } from '@angular/core';

// @Injectable({ providedIn: 'root' })
// export class RoleGuard {
//   constructor(private auth: AuthService, private router: Router) {}

//   canActivate(route: ActivatedRouteSnapshot) {
//     if (this.auth.getRole() !== route.data['role']) {
//       this.router.navigate(['/denied']);
//       return false;
//     }
//     return true;
//   }
// }
import { Injectable } from '@angular/core';
import {
  CanActivate,
  Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot
} from '@angular/router';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const role = localStorage.getItem('role');

    if (role === 'ADMIN') {
      return true;
    }

    this.router.navigate(['/denied']);
    return false;
  }
}
