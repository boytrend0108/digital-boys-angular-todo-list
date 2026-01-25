import { Component, computed, signal, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { TodoItem } from '../../types/todo';
import { TodosService } from '../../services/todos-service';
import { MessageService } from '../../services/message-service';
import { TodoForm } from '../todo-form/todo-form';
import { Todo } from '../todo/todo';
import { Message } from '../message/message';
import { toSignal } from '@angular/core/rxjs-interop';
import { Filters } from '../filters/filters';
import { ActivatedRoute } from '@angular/router';
import { distinctUntilChanged, switchMap } from 'rxjs';

type TodoStatus = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-todo-page',
  imports: [TodoForm, Todo, Message, AsyncPipe, Filters],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.scss',
})
export class TodoPage {
  private todosService = inject(TodosService);
  private messageService = inject(MessageService);
  private route = inject(ActivatedRoute);

  todos$ = this.todosService.todos$;
  todos = toSignal(this.todos$, { initialValue: [] });
  activeTodos$ = this.todos$.pipe(
    distinctUntilChanged(),
    switchMap((todos) => {
      return [todos.filter((todo) => !todo.completed)];
    }),
  );
  errorMessage = signal<string>('');
  visibleTodos$ = this.route.params.pipe(
    switchMap((params) => {
      switch (params['status'] as TodoStatus) {
        case 'active':
          return this.activeTodos$;
        case 'completed':
          return this.todos$.pipe(
            switchMap((todos) => {
              return [todos.filter((todo) => todo.completed)];
            }),
          );
        default:
          return this.todos$;
      }
    }),
  );

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      console.log(params);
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
