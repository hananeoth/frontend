import { Injectable } from '@angular/core';
import { Event } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private events: Event[] = [];
  private nextId = 1;

  getAll(): Event[] {
    return this.events;
  }

  getById(id: number): Event | undefined {
    return this.events.find(e => e.id === id);
  }

  add(event: Event) {
    event.id = this.nextId++;
    this.events.push(event);
  }

  update(updated: Event) {
    const index = this.events.findIndex(e => e.id === updated.id);
    if (index !== -1) {
      this.events[index] = updated;
    }
  }

  delete(id: number) {
    this.events = this.events.filter(e => e.id !== id);
  }
}
