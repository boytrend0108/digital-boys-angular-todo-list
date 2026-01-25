import { Routes } from '@angular/router';
import { TodoPage } from './components/todo-page/todo-page';

export const routes: Routes = [
  { path: 'todos/:status', component: TodoPage },
  {
    path: 'about',
    loadComponent: () => import('./components/about-page/about-page').then((m) => m.AboutPage),
  },
  { path: '', redirectTo: '/todos/all', pathMatch: 'full' },
  { path: '**', redirectTo: '/todos/all', pathMatch: 'full' },
];
