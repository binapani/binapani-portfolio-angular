import { Routes } from '@angular/router';

export const routes: Routes = [

  // Existing portfolio
  {
    path: '',
    loadComponent: () =>
      import('./app.component').then(m => m.AppComponent)
  },

  // Multi-game parent route
  {
    path: 'games/:gameId',

    loadComponent: () =>
      import('./pages/game-details/game-details')
        .then(m => m.GameDetailsComponent),

    children: [

      // Privacy Policy
      {
        path: 'privacy-policy',
        loadComponent: () =>
          import('./pages/privacy-policy/privacy-policy')
            .then(m => m.PrivacyPolicyComponent)
      },

      // Terms & Conditions
      {
        path: 'terms',
        loadComponent: () =>
          import('./pages/terms/terms')
            .then(m => m.TermsComponent)
      },

      // Data Deletion
      {
        path: 'data-deletion',
        loadComponent: () =>
          import('./pages/data-deletion/data-deletion')
            .then(m => m.DataDeletionComponent)
      },

      // Support
      {
        path: 'support',
        loadComponent: () =>
          import('./pages/support/support')
            .then(m => m.SupportComponent)
      }

    ]
  },

  // Unknown routes
  {
    path: '**',
    redirectTo: ''
  }

];