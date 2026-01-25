import { Component, computed, signal } from '@angular/core';
import { TodoItem } from '../../types/todo';
import { TodosService } from '../../services/todos-service';
import { MessageService } from '../../services/message-service';
import { TodoForm } from '../todo-form/todo-form';
import { Todo } from '../todo/todo';
import { App } from '../../app';
import { Message } from '../message/message';

@Component({
  selector: 'app-todo-page',
  imports: [TodoForm, Todo, Message],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.scss',
})
export class TodoPage {
  todos = signal<TodoItem[]>([]);
  activeTodos = computed(() => this.todos().filter((todo) => !todo.completed));
  errorMessage = signal<string>('');

  constructor(
    private todosService: TodosService,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.todosService.todos$.subscribe({
      next: (todos) => {
        this.todos.set(todos);
      },
    });

    this.todosService.loadTodos().subscribe({
      error: () => {
        this.messageService.showMessage('Failed to load todos');
      },
    });
  }

  addTodo(title: string) {
    this.todosService.createTodo(title).subscribe({
      error: () => {
        this.messageService.showMessage('Failed to create todo');
      },
    });
  }

  updateTodo(todo: TodoItem, newTitle: string) {
    console.log(todo);
    this.todosService.updateTodo({ ...todo, title: newTitle }).subscribe({
      error: () => {
        this.messageService.showMessage('Failed to update todo');
      },
    });
  }

  toggleTodo(todo: TodoItem) {
    this.todosService.updateTodo({ ...todo, completed: !todo.completed }).subscribe({
      error: () => {
        this.messageService.showMessage('Failed to toggle todo');
      },
    });
  }

  deleteTodo(todo: TodoItem) {
    this.todosService.deleteTodo(todo).subscribe({
      error: () => {
        this.messageService.showMessage('Failed to delete todo');
      },
    });
  }
}
