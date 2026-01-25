import { Injectable } from '@angular/core';
import { TodoItem } from '../types/todo';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, ReplaySubject, shareReplay, switchMap, tap } from 'rxjs';

const API_URL = 'https://mate.academy/students-api/todos';
const USER_ID = 6548;
@Injectable({
  providedIn: 'root',
})
export class TodosService {
  // refresh$$ = new ReplaySubject<void>(1);
  refresh$$ = new BehaviorSubject(null);
  todos$: Observable<TodoItem[]>;

  constructor(private http: HttpClient) {
    this.todos$ = this.refresh$$.pipe(switchMap(() => this.getTodos()));
    shareReplay(1);
  }

  getTodos() {
    return this.http.get<TodoItem[]>(`${API_URL}?userId=${USER_ID}`);
  }

  createTodo(title: string) {
    return this.http
      .post<TodoItem>(API_URL, {
        userId: USER_ID,
        title,
        completed: false,
      })
      .pipe(
        tap({
          next: () => {
            this.refresh$$.next(null);
          },
        }),
      );
  }

  updateTodo(newTodo: TodoItem) {
    return this.http.patch<TodoItem>(`${API_URL}/${newTodo.id}`, newTodo).pipe(
      tap({
        next: () => {
          this.refresh$$.next(null);
        },
      }),
    );
  }

  deleteTodo(todo: TodoItem) {
    return this.http.delete(`${API_URL}/${todo.id}`).pipe(
      tap({
        next: () => {
          this.refresh$$.next(null);
        },
      }),
    );
  }
}
