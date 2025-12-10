import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Event } from '../app.component';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-list.component.html'
})
export class EventListComponent {
  @Input() events: Event[] = [];
  @Output() editEvent = new EventEmitter<Event>();
  @Output() deleteEvent = new EventEmitter<number>();
}
