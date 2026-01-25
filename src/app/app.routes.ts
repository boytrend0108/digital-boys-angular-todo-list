import { Routes } from '@angular/router';
import { TodoPage } from './components/todo-page/todo-page';
import { AboutPage } from './components/about-page/about-page';

export const routes: Routes = [
  { path: 'todos', component: TodoPage },
  { path: 'about', component: AboutPage },
  { path: '', redirectTo: '/todos', pathMatch: 'full' },
  { path: '**', redirectTo: '/todos', pathMatch: 'full' },
];
