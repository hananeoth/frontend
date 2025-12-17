import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EventFormComponent } from './event-form/event-form.component';
import { EventListComponent } from './event-list/event-list.component';

import { ParticipantFormComponent, Participant } from './participant-form/participant-form.component';
import { NotificationComponent } from './notification/notification.component';

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    EventFormComponent,
    EventListComponent,
    ParticipantFormComponent,
    NotificationComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  /** NOTIFICATIONS */
  notification = '';

  /** ÉVÉNEMENTS */
  events: Event[] = [];
  nextEventId = 1;
  selectedEvent: Event | null = null;

  /** PARTICIPANTS */
  participants: Participant[] = [];
  nextParticipantId = 1;
  selectedParticipant: Participant | null = null;

  /* === ÉVÉNEMENTS === */

  addEvent(e: any) {
    const newEvent: Event = {
      ...e,
      id: this.nextEventId++
    };
    this.events.push(newEvent);
    this.showNotif(`Événement "${newEvent.title}" ajouté !`);
  }

  editEvent(event: Event) {
    this.selectedEvent = { ...event };
  }

  updateEvent(event: any) {
    const updatedEvent = event as Event;
    this.events = this.events.map(e => e.id === updatedEvent.id ? updatedEvent : e);
    this.selectedEvent = null;
    this.showNotif(`Événement "${updatedEvent.title}" modifié !`);
  }

  deleteEvent(id: number) {
    const ev = this.events.find(e => e.id === id);
    if (!ev) return;

    this.events = this.events.filter(e => e.id !== id);
    this.showNotif(`Événement "${ev.title}" supprimé !`);
  }

  cancelEventEdit() {
    this.selectedEvent = null;
  }

  /* === PARTICIPANTS === */

  addParticipant(p: Participant) {
    p.id = this.nextParticipantId++;
    this.participants.push(p);
    this.showNotif(`Participant "${p.name}" ajouté !`);
  }

  editParticipant(p: Participant) {
    this.selectedParticipant = { ...p };
  }

  updateParticipant(updated: Participant) {
    this.participants = this.participants.map(p => p.id === updated.id ? updated : p);
    this.selectedParticipant = null;
    this.showNotif(`Participant "${updated.name}" modifié !`);
  }

  deleteParticipant(id: number) {
    const p = this.participants.find(pp => pp.id === id);
    if (!p) return;

    this.participants = this.participants.filter(pp => pp.id !== id);
    this.showNotif(`Participant "${p.name}" supprimé !`);
  }

  cancelParticipantEdit() {
    this.selectedParticipant = null;
  }

  /* === NOTIFICATION === */
  showNotif(msg: string) {
    this.notification = msg;
    setTimeout(() => this.notification = '', 3000);
  }
}
