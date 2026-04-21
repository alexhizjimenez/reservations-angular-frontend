import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

export const pagesRoutes: Routes = [
  {
    path: 'pages',
    component: LayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
        data: { title: 'Dashboard' },
      },
      {
        path: 'reservations',
        loadComponent: () => import('./reservation/reservation.component').then(m => m.ReservationComponent),
        data: { title: 'Reservaciones' },
      },
      {
        path: 'customers',
        loadComponent: () => import('./customer/customer.component').then(m => m.CustomerComponent),
        data: { title: 'Clientes' },
      },
      {
        path: 'rooms',
        loadComponent: () => import('./room/room.component').then(m => m.RoomComponent),
        data: { title: 'Habitaciones' },
      },
      {
        path: 'reports',
        loadComponent: () => import('./report/report.component').then(m => m.ReportComponent),
        data: { title: 'Reportes' },
      },
      {
        path: '',
        redirectTo: 'reservations',
        pathMatch: 'full',
      },
    ],
  },
];
