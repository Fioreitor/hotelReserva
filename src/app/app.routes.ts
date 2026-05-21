import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'cv-panel', 
    pathMatch: 'full',
  },
  {
    path: 'cv-panel',
    loadComponent: () => import('./pages/cv-panel/cv-panel.page').then( m => m.CvPanelPage)
  },
];
// import { Routes } from '@angular/router';

// export const routes: Routes = [
//   {
//     path: '',
//     redirectTo: 'reserva', 
//     pathMatch: 'full',
//   },
//   {
//     path: 'reserva',
//     loadComponent: () => import('./pages/reserva/reserva.page').then( m => m.ReservaPage)
//   },
//   {
//     path: 'cv-panel', 
//     loadComponent: () => import('./pages/cv-panel/cv-panel.page').then( m => m.CvPanelPage)
//   },
// ];