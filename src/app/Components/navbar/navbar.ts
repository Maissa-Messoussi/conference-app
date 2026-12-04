import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  service = inject(ConferenceService);

  links = signal([
    { name: 'Accueil', path: '/' },
    { name: 'Profil', path: '/profil' },
    { name: 'Conférences', path: '/conferences' },
    { name: 'Amis', path: '/amis' },
    { name: 'Notifications', path: '/notifications' },
  ]);
}