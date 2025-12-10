import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Participant {
  id: number;        // IMPORTANT pour update/delete
  name: string;
  email: string;
}

@Component({
  selector: 'app-participant-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h3>{{ participant ? 'Modifier un participant' : 'Ajouter un participant' }}</h3>

    <form (ngSubmit)="onSubmit()">

      <label>Nom :</label>
      <input type="text" [(ngModel)]="formData.name" name="name" required>

      <label>Email :</label>
      <input type="email" [(ngModel)]="formData.email" name="email" required>

      <button type="submit">
        {{ participant ? 'Modifier' : 'Ajouter' }}
      </button>

    </form>
  `
})
export class ParticipantFormComponent {

  /** Participant reçu pour édition */
  @Input() participant: Participant | null = null;

  /** Retourner les données */
  @Output() saveParticipant = new EventEmitter<Participant>();

  /** Annuler l’édition */
  @Output() cancelEdit = new EventEmitter<void>();

  /** Données du formulaire */
  formData: Participant = { id: 0, name: '', email: '' };

  /** Mettre à jour le formulaire quand @Input change */
  ngOnChanges() {
    if (this.participant) {
      this.formData = { ...this.participant }; // copie
    } else {
      this.formData = { id: 0, name: '', email: '' };
    }
  }

  /** Ajouter ou modifier */
  onSubmit() {
    if (!this.formData.name || !this.formData.email) return;

    this.saveParticipant.emit(this.formData);

    // reset si ajout
    if (!this.participant) {
      this.formData = { id: 0, name: '', email: '' };
    }
  }
}
