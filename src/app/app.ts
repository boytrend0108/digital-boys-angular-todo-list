import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

const todos = [
  { id: 1, title: 'Learn Angular', completed: true },
  { id: 2, title: 'Build a Todo App', completed: false },
  { id: 3, title: 'Master Signals', completed: true },
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-todo-app');
  todos = todos;
  editing = false;
}
