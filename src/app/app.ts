import { JsonPipe } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Todo } from './components/todo/todo';
import { TodoItem } from './types/todo';

const todos = [
  { id: 1, title: 'Learn Angular', completed: true },
  { id: 2, title: 'Build a Todo App', completed: false },
  { id: 3, title: 'Master Signals', completed: true },
  { id: 4, title: 'Master Angular', completed: true },
  { id: 5, title: 'Master Components', completed: true },
  { id: 6, title: 'Master Routing', completed: false },
];

@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet, ReactiveFormsModule, JsonPipe, Todo],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  todos = todos;
  editing = false;
  todoForm = new FormGroup({
    title: new FormControl('', {
      validators: [Validators.required, Validators.minLength(3)],
      nonNullable: true,
    }),
  });

  get activeTodos() {
    return this.todos.filter((todo) => !todo.completed);
  }

  get title() {
    return this.todoForm.get('title') as FormControl;
  }

  handleFormSubmit() {
    if (this.todoForm.valid) {
      this.addTodo(this.title.value);
      this.todoForm.reset();
    }
  }

  addTodo(title: string) {
    const newTodo: TodoItem = {
      id: Date.now(),
      title,
      completed: false,
    };

    this.todos = [...this.todos, newTodo];
  }

  renameTodo(todoId: number, title: string) {
    this.todos = this.todos.map((todo) => (todo.id === todoId ? { ...todo, title } : todo));
  }

  toggleTodo(todoId: number) {
    this.todos = this.todos.map((todo) =>
      todo.id === todoId ? { ...todo, completed: !todo.completed } : todo,
    );
  }

  deleteTodo(todoId: number) {
    this.todos = this.todos.filter((todo) => todo.id !== todoId);
  }
}
