import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Conference } from '../../models/conference';
import { Confdetails } from '../confdetails/confdetails';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, Confdetails, RouterLink, RouterOutlet],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private service = inject(ConferenceService);

  conferences = this.service.conferences;

  searchTerm = signal('');
  selectedId = signal<number | null>(null);
  today = new Date();

  selectedConference = computed<Conference | null>(
    () => this.conferences().find((c) => c.id === this.selectedId()) ?? null
  );

  filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.conferences().filter((c) => c.title.toLowerCase().includes(term));
  });

  select(id: number) {
    this.selectedId.set(id);
  }

  register(event: Event, c: Conference) {
    event.stopPropagation();
    this.service.addParticipant(c.id);
  }

  onChildRegistered(id: number) {
    this.service.addParticipant(id);
  }
}