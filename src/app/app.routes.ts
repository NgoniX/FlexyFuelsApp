import { Routes } from '@angular/router';
import { IntroGuard } from './guards/intro.guard';
import { AuthGuard } from './guards/auth.guard';
import { GuestGuard } from './guards/guest.guard';

export const routes: Routes = [
  {
    path: 'intro',
    loadComponent: () => import('./pages/intro/intro.page').then(m => m.IntroPage),
  },
  {
    path: 'tabs',
    loadComponent: () => import('./pages/tabs/tabs.page').then(m => m.TabsPage),
    canActivate: [IntroGuard, AuthGuard],
    children: [
      {
        path: 'home',
        loadComponent: () => import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage),
      },
      {
        path: 'cars',
        loadComponent: () => import('./pages/cars/cars.page').then(m => m.CarsPage),
      },
      {
        path: 'cars/:id',
        loadComponent: () => import('./pages/car-details/car-details.page').then(m => m.CarDetailsPage),
      },
      {
        path: 'garages',
        loadComponent: () => import('./pages/garages/garages.page').then(m => m.GaragesPage),
      },
      {
        path: 'mechanic',
        loadComponent: () => import('./pages/mechanic/mechanic.page').then(m => m.MechanicPage),
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage),
      },
      {
        path: 'account-details',
        loadComponent: () => import('./pages/account-details/account-details.page').then(m => m.AccountDetailsPage),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage),
    canActivate: [IntroGuard, GuestGuard]
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage),
    canActivate: [IntroGuard, GuestGuard]
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'home',
    redirectTo: 'tabs/home',
    pathMatch: 'full'
  },
  {
    path: 'cars',
    redirectTo: 'tabs/cars',
    pathMatch: 'full'
  },
  {
    path: 'garages',
    redirectTo: 'tabs/garages',
    pathMatch: 'full'
  },
  {
    path: 'mechanic',
    redirectTo: 'tabs/mechanic',
    pathMatch: 'full'
  },
  {
    path: 'profile',
    redirectTo: 'tabs/profile',
    pathMatch: 'full'
  }
];
