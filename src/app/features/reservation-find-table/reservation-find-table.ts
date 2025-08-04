import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { DatepickerComponent } from '../../shared/components/datepicker/datepicker';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LabelsService } from '../../shared/services/labels';
import { ReservationFindLabels } from '../../shared/interfaces/reservation-find';

@Component({
  selector: 'reservation-find-table',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DatepickerComponent
  ],
  templateUrl: './reservation-find-table.html',
  styleUrl: './reservation-find-table.scss'
})
export class ReservationFindTableComponent {
  @Input() adultSizes: number[] = [];
  @Input() childrenSizes: number[] = [];
  @Input() partySize: number | null = null;
  @Input() childrenCount: number | null = null;
  @Input() selectedSeatingType: string | null = null;
  @Input() selectedDate: Date | null = null;
  @Input() timeSlots: string[] = [];
  @Input() selectedTime: string | null = null;
  @Input() isSmokingArea: boolean | null = null;

  @Output() partySizeChange = new EventEmitter<number>();
  @Output() childrenCountChange = new EventEmitter<number>();
  @Output() selectedDateChange = new EventEmitter<Date>();
  @Output() selectedTimeChange = new EventEmitter<string>();
  @Output() isSmokingAreaChange = new EventEmitter<boolean>();
  @Output() checkAvailability = new EventEmitter<void>();

  reservationFindLabels: ReservationFindLabels;
  showError: boolean = false;

  constructor(private labelsService: LabelsService) {
    this.reservationFindLabels = this.labelsService.getReservationFindLabels();
  }

  get filteredAdultSizes(): number[] {
    const children = Number(this.childrenCount ?? 0);
    return this.adultSizes.filter(size => size + children <= 12);
  }

  get filteredChildrenSizes(): number[] {
    const party = Number(this.partySize ?? 0);
    return this.childrenSizes.filter(size => size + party <= 12);
  }

  decrementAdults(): void {
    if ((this.partySize ?? 0) > 1) {
      this.partySize = (this.partySize ?? 0) - 1;
      this.partySizeChange.emit(this.partySize);
    }
  }

  incrementAdults(): void {
    if ((this.partySize ?? 0) + (this.childrenCount ?? 0) < 12) {
      this.partySize = (this.partySize ?? 0) + 1;
      this.partySizeChange.emit(this.partySize);
    }
  }

  decrementChildren(): void {
    if ((this.childrenCount ?? 0) > 0) {
      this.childrenCount = (this.childrenCount ?? 0) - 1;
      this.childrenCountChange.emit(this.childrenCount);
    }
  }

  incrementChildren(): void {
    if ((this.partySize ?? 0) + (this.childrenCount ?? 0) < 12) {
      this.childrenCount = (this.childrenCount ?? 0) + 1;
      this.childrenCountChange.emit(this.childrenCount);
    }
  }

  checkAvailabilityHandler(): void {
    if (
      !this.partySize ||
      !this.selectedDate ||
      !this.selectedTime ||
      this.isSmokingArea === null || this.isSmokingArea === undefined
    ) {
      this.showError = true;
      return;
    }
    this.showError = false;
    this.checkAvailability.emit();
  }

  getReservedCount(seatingType: string, date: Date, time: string): number {
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    return reservations
      .filter((r: any) =>
        r.selectedSeatingType === seatingType &&
        r.selectedDate === date.toISOString() &&
        r.selectedTime === time
      )
      .reduce((sum: number, r: any) => sum + (r.partySize || 0), 0);
  }

}
