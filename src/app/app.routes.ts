import { Routes } from '@angular/router';
import { EventListComponent } from './event-list/event-list.component';
import { EventDetailComponent } from './event-detail/event-detail.component';
import { EventFormComponent } from './event-form/event-form.component';
import { ParticipantFormComponent } from './participant-form/participant-form.component';

export const routes: Routes = [
  { path: 'events', component: EventListComponent },
  { path: 'events/:id', component: EventDetailComponent },
  { path: 'add', component: EventFormComponent },
  { path: 'participant', component: ParticipantFormComponent },
  { path: '', redirectTo: 'events', pathMatch: 'full' }
];

