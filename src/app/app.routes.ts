
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./app.component').then(m => m.AppComponent)
  },

  {
    path: 'games/:gameId',
    loadComponent: () =>
      import('./pages/game-details/game-details')
        .then(m => m.GameDetailsComponent),

    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'privacy-policy'
      },
      {
        path: 'privacy-policy',
        loadComponent: () =>
          import('./pages/privacy-policy/privacy-policy')
            .then(m => m.PrivacyPolicyComponent)
      },
      {
        path: 'terms',
        loadComponent: () =>
          import('./pages/terms/terms')
            .then(m => m.TermsComponent)
      },
      {
        path: 'data-deletion',
        loadComponent: () =>
          import('./pages/data-deletion/data-deletion')
            .then(m => m.DataDeletionComponent)
      },
      {
        path: 'support',
        loadComponent: () =>
          import('./pages/support/support')
            .then(m => m.SupportComponent)
      }
    ]
  },

  { path: '**', redirectTo: '' }
];
