import { Routes } from '@angular/router';
import { pagesRoutes } from './pages/pages.route';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent)
  },
  ...pagesRoutes,
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
