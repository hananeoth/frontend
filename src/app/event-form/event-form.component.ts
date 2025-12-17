import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface EventItem {
  id?: number;
  title: string;
  description: string;
  date: string;
}

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.css']  // ✔ CORRECT
})
export class EventFormComponent {

  @Input() event: EventItem | null = null;
  @Output() save = new EventEmitter<EventItem>();
  @Output() cancelEdit = new EventEmitter<void>();

  title = '';
  description = '';
  date = '';

  ngOnChanges() {
    if (this.event) {
      this.title = this.event.title;
      this.description = this.event.description;
      this.date = this.event.date;
    }
  }

  submit() {
    const newEvent: EventItem = {
      id: this.event?.id,
      title: this.title,
      description: this.description,
      date: this.date
    };
    this.save.emit(newEvent);
    this.reset();
  }

  cancel() {
    this.cancelEdit.emit();
    this.reset();
  }

  reset() {
    this.title = '';
    this.description = '';
    this.date = '';
  }
}
