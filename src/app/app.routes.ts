import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AuthGuard } from './core/auth/auth.guard';
import { RoleGuard } from './core/auth/role.guard';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin').then(m => m.AdminPage),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['admin'] },
  },
  {
    path: 'articles/:slug',
    loadComponent: () =>
      import('./pages/article/article').then(m => m.ArticlePage),
  },
  { path: '**', redirectTo: '' },
];

