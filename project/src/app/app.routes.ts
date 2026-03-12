import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage),
  },

  {
    path: 'app/:id',
    loadComponent: () =>
      import('./lista-apps/lista-apps.component').then(m => m.ListaAppsComponent),
  },

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];