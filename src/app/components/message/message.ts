import { Component, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { MessageService } from '../../services/message-service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-message',
  imports: [],
  templateUrl: './message.html',
  styleUrl: './message.scss',
})
export class Message implements OnInit, OnDestroy {
  @Input() title: string = 'Error';
  message = signal('');
  hidden = signal(true);
  destroy$$ = new Subject();

  constructor(private messageService: MessageService) {}
  ngOnDestroy(): void {
    this.destroy$$.next(null);
    this.destroy$$.complete();
  }

  ngOnInit() {
    this.messageService.message$.pipe(takeUntil(this.destroy$$)).subscribe((message) => {
      this.hidden.set(false);
      this.message.set(message);
    });
  }
}
