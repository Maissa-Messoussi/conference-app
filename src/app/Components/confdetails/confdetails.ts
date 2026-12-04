import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-confdetails',
  imports: [DatePipe, RouterLink],
  templateUrl: './confdetails.html',
  styleUrl: './confdetails.css',
})
export class Confdetails {
  conference = input<Conference | null>(null);
  registered = output<number>();

  onRegister(c: Conference) {
    this.registered.emit(c.id);
  }
}