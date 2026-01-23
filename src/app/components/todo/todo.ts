import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoItem } from '../../types/todo';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Todo implements OnChanges {
  @Input() todo!: TodoItem;
  @Output() delete = new EventEmitter<void>();
  @Output() rename = new EventEmitter<string>();
  @Output() toggle = new EventEmitter<void>();

  editing = false;
  title = '';

  @ViewChild('tittleField')
  set tittleField(field: ElementRef) {
    if (field) {
      field.nativeElement.focus();
    }
  }

  constructor() {}
  ngOnChanges({ todo }: SimpleChanges): void {
    if (todo.currentValue.title !== todo.previousValue?.title) {
      this.title = todo.currentValue.title;
    }
  }

  edit() {
    this.editing = true;
    this.title = this.todo.title;
  }

  save() {
    if (!this.editing) return;

    this.editing = false;
    this.rename.emit(this.title);
  }
}
