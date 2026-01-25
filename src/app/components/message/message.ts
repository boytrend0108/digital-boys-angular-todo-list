import { Component, Input, OnInit, signal } from '@angular/core';
import { MessageService } from '../../services/message-service';

@Component({
  selector: 'app-message',
  imports: [],
  templateUrl: './message.html',
  styleUrl: './message.scss',
})
export class Message implements OnInit {
  @Input() title: string = 'Error';
  message = signal('');
  hidden = signal(true);

  constructor(private messageService: MessageService) {}

  ngOnInit() {
    this.messageService.message$.subscribe((message) => {
      this.hidden.set(false);
      this.message.set(message);
    });
  }
}
