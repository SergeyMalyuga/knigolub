import { Routes } from '@angular/router';
import { AppRoute } from './core/constants/const';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: AppRoute.MAIN,
    title: 'Главная страница',
    loadComponent: () => import('./pages/main/main.component').then((m) => m.MainComponent),
  },
  {
    path: AppRoute.LOGIN,
    title: 'Войти в клуб',
    loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: AppRoute.PROFILE,
    canActivate: [authGuard],
    title: 'Профиль',
    loadComponent: () =>
      import('./pages/profile/profile.component').then((m) => m.ProfileComponent),
  },
  {
    path: AppRoute.FAVORITES,
    title: 'Избранное',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/favorites/favorites.component').then((m) => m.FavoritesComponent),
  },
  {
    path: `${AppRoute.BOOK}/:id`,
    loadComponent: () => import('./pages/book/book.component').then((m) => m.BookComponent),
  },
  {
    path: '**',
    title: '404 Not Found',
    loadComponent: () => import('./pages/404/404.component').then((m) => m.NotFoundComponent),
  },
];
