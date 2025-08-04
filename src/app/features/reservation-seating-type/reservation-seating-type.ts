import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SeatingType } from '../../shared/interfaces/seating-type';
import { LabelsService } from '../../shared/services/labels';
import { ReservationSeatingTypeLabels } from '../../shared/interfaces/reservation-seating-type';
import { ReservationService } from '../../shared/services/reservation';

@Component({
  selector: 'reservation-seating-type',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reservation-seating-type.html',
  styleUrls: ['./reservation-seating-type.scss']
})
export class ReservationSeatingTypeComponent {
  @Input() selectedDate: Date | null = null;
  @Input() selectedTime: string | null = null;
  @Input() showSeatingInfo: string | null = null;
  @Input() selectedSeatingType: string | null = null;
  @Input() isSmokingArea: boolean | null = null;
  @Input() partySize: number | null = null;
  
  @Output() showSeatingInfoChange = new EventEmitter<string | null>();
  @Output() selectSeating = new EventEmitter<string>();

  seatingTypeLabels: ReservationSeatingTypeLabels;

  seatingTypes: SeatingType[] = [
    { region: 'Main Hall', description: 'Comfortable indoor table for groups or couples.', available: true },
    { region: 'Bar', description: 'Elevated table, great for casual drinks and small bites.', available: true },
    { region: 'Riverside', description: 'Enjoy fresh air and outdoor ambiance.', available: true },
    { region: 'Riverside (Smoking)', description: 'Bar seating for solo guests or small groups.', available: true }
  ];

  constructor(
    private labelsService: LabelsService,
    private reservationService: ReservationService
  ) {
    this.seatingTypeLabels = this.labelsService.getReservationSeatingTypeLabels();
  }

  toggleSeatingInfo(region: string): void {
    this.showSeatingInfoChange.emit(this.showSeatingInfo === region ? null : region);
  }

  selectSeatingType(region: string): void {
    this.selectSeating.emit(region);
  }

  isTypeDisabled(type: SeatingType): boolean {
    const maxSizes = this.reservationService.maxSizes;
    
    if (!type.available) return true;
    if (this.isSmokingArea === true && type.region !== 'Riverside (Smoking)') return true;
    if (this.isSmokingArea === false && type.region === 'Riverside (Smoking)') return true;
    if (this.partySize && this.partySize > maxSizes[type.region]) return true;
    if (this.isTypeFull(type)) return true;
    return false;
  }

  isTypeSelected(type: SeatingType): boolean {
    return this.selectedSeatingType === type.region && !this.isTypeDisabled(type);
  }

  isTypeFull(type: SeatingType): boolean {
    if (!this.selectedDate || !this.selectedTime || !this.partySize) return false;
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const selectedDateStr = this.reservationService.getLocalDateString(this.selectedDate);
    const maxSizes = this.reservationService.maxSizes;
    
    if (this.partySize > maxSizes[type.region]) return true;

    const reservedCount = reservations
      .filter((r: any) =>
        r.selectedSeatingType === type.region &&
        this.reservationService.getLocalDateString(r.selectedDate) === selectedDateStr &&
        r.selectedTime === this.selectedTime
      )
      .reduce((sum: number, r: any) => sum + Number(r.partySize || 0), 0);

    return reservedCount + this.partySize > maxSizes[type.region];
  }
  
  getSeatsLeft(type: SeatingType): number {
    const maxSizes = this.reservationService.maxSizes;
    if (!this.selectedDate || !this.selectedTime) return maxSizes[type.region];
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const selectedDateStr = this.reservationService.getLocalDateString(this.selectedDate);

    const reservedCount = reservations
      .filter((r: any) =>
        r.selectedSeatingType === type.region &&
        this.reservationService.getLocalDateString(r.selectedDate) === selectedDateStr &&
        r.selectedTime === this.selectedTime
      )
      .reduce((sum: number, r: any) => sum + Number(r.partySize || 0), 0);

    return Math.max(0, maxSizes[type.region] - reservedCount);
  }

}
