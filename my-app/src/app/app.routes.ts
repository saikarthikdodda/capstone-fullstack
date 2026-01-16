import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DealsComponent } from './deals/deals.component';
import { CreateDealComponent } from './create-deal/create-deal.component';
import { UsersComponent } from './users/users.component';
import { AdminGuard } from './admin.guard';
import { CreateUserComponent } from './create-user/create-user.component';

export const routes: Routes = [
     { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      
      { path: 'deals', component: DealsComponent },
      { path: 'create-deal', component: CreateDealComponent },

      // ADMIN ONLY
      { path: 'users', component: UsersComponent, canActivate: [AdminGuard] },
      { path: 'create-user', component: CreateUserComponent, canActivate: [AdminGuard] }
    ]
  },
];
