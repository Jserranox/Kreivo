import { Routes } from '@angular/router';
import { AuthPageComponent } from './auth/pages/auth-page/auth-page.component';

export const routes: Routes = [
  {
    path: 'auth',
    component: AuthPageComponent,
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.route')
  },
  {
    path: 'profile',
    loadComponent: () => import('./shared/pages/profile-page/profile-page.component')
  },
  {
    path: '**',
    redirectTo: 'auth'
  }
];
