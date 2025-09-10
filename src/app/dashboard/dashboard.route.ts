import { Routes } from '@angular/router';
import { LayoutComponent } from './pages/layout/layout.component';

export const DashBoardRoutes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home.component')
      },
      {
        path: '**',
        redirectTo: 'home'
      }
    ]
  }
]

export default DashBoardRoutes;
