import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./hero/hero').then(m => m.Hero),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./hero/hero').then(m => m.Hero),
  },
  {
    path: 'stack',
    loadComponent: () =>
      import('./stack/stack').then(m => m.Stack),
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./projects/projects').then(m => m.Projects),
  },

   {
    path: 'parcours',
    loadComponent: () =>
      import('./journey/journey').then(m => m.Journey),
  },

     {
    path: 'contact',
    loadComponent: () =>
      import('./contact/contact').then(m => m.Contact),
  },
  {
    path: '**',
    redirectTo: '',
  },
];