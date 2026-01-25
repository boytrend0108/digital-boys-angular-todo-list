import { Pipe, PipeTransform } from '@angular/core';
import { TodoItem } from '../types/todo';

@Pipe({
  name: 'filterActive',
})
export class FilterActivePipe implements PipeTransform {
  transform(todos: TodoItem[]): TodoItem[] {
    return todos.filter((todo) => !todo.completed);
  }
}
