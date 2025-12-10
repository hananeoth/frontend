import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="message" class="notification">
      {{ message }}
    </div>
  `,
  styles: [`
    .notification {
      background: #cce5ff;
      padding: 10px;
      margin: 10px 0;
      border: 1px solid #004085;
      border-radius: 5px;
      color: #004085;
    }
  `]
})
export class NotificationComponent {
  show(message: string) {
      throw new Error('Method not implemented.');
  }
  @Input() message: string = '';
}
