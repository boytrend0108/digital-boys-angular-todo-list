import { Injectable } from '@angular/core';
import { TodoItem } from '../types/todo';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap, withLatestFrom } from 'rxjs';

const API_URL = 'https://mate.academy/students-api/todos';
const USER_ID = 6548;
@Injectable({
  providedIn: 'root',
})
export class TodosService {
  private todos$$ = new BehaviorSubject<TodoItem[]>([]);
  todos$ = this.todos$$.asObservable();

  constructor(private http: HttpClient) {}

  loadTodos() {
    return this.http.get<TodoItem[]>(`${API_URL}?userId=${USER_ID}`).pipe(
      tap((todos) => {
        this.todos$$.next(todos);
      }),
    );
  }

  createTodo(title: string) {
    return this.http
      .post<TodoItem>(API_URL, {
        userId: USER_ID,
        title,
        completed: false,
      })
      .pipe(
        withLatestFrom(this.todos$$),
        tap({
          next: ([newTodo, todos]) => {
            this.todos$$.next([...todos, newTodo]);
          },
        }),
      );
  }

  updateTodo(newTodo: TodoItem) {
    return this.http.patch<TodoItem>(`${API_URL}/${newTodo.id}`, newTodo).pipe(
      withLatestFrom(this.todos$$),
      tap({
        next: ([updatedTodo, todos]) => {
          this.todos$$.next(todos.map((t) => (t.id === updatedTodo.id ? updatedTodo : t)));
        },
      }),
    );
  }

  deleteTodo(todo: TodoItem) {
    return this.http.delete(`${API_URL}/${todo.id}`).pipe(
      withLatestFrom(this.todos$$),
      tap({
        next: ([_, todos]) => {
          this.todos$$.next(todos.filter((t) => t.id !== todo.id));
        },
      }),
    );
  }
}
