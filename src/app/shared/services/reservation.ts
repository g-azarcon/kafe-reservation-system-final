import { Injectable } from '@angular/core';
import { ReservationData } from '../interfaces/reservation-data';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  readonly maxSizes: Record<string, number> = {
    'Main Hall': 12,
    'Bar': 4,
    'Riverside': 8,
    'Riverside (Smoking)': 6
  };
  
  getLocalDateString(date: Date | string | null): string {
    if (!date) return '';
    const d = typeof date === 'string' ? new Date(date) : date;
    return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
  }

  saveReservation(data: ReservationData): void {
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    reservations.push(data);
    localStorage.setItem('reservations', JSON.stringify(reservations));
  }
}
