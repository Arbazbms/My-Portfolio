import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { NotFound } from './pages/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: '**', component: NotFound, title: 'Page not found — Arbaz' },
];
