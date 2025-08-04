import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationTab } from '../../shared/enums/reservation-tab';
import { FormsModule } from '@angular/forms';
import { ReservationFindTableComponent } from '../reservation-find-table/reservation-find-table';
import { ReservationSeatingTypeComponent } from '../reservation-seating-type/reservation-seating-type';
import { ReservationDetailsComponent } from '../reservation-details/reservation-details';
import { ReservationData } from '../../shared/interfaces/reservation-data';
import { ADULT_SIZES, CHILDREN_SIZES, TIME_SLOTS } from '../../shared/constants/reservation-options';
import { LabelsService } from '../../shared/services/labels';
import { ReservationLabels } from '../../shared/interfaces/reservation-labels';

@Component({
  selector: 'reservation',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReservationFindTableComponent,
    ReservationSeatingTypeComponent,
    ReservationDetailsComponent
  ],
  templateUrl: './reservation.html',
  styleUrls: ['./reservation.scss']
})
export class ReservationComponent {
  @Input() firstName: string = '';
  @Output() closeModalEvent = new EventEmitter<void>();
  @Output() checkoutEvent = new EventEmitter<ReservationData>();
  
  reservationLabels: ReservationLabels;
  reservationTabs = ReservationTab;
  activeTab: ReservationTab = ReservationTab.FindTable;
  isClosing = false;

  // Reservation details
  lastName: string = '';
  phoneNumber: string = '';
  email: string = '';

  // Initial Booking Information
  adultSizes = ADULT_SIZES;
  childrenSizes = CHILDREN_SIZES;
  timeSlots = TIME_SLOTS;
  
  partySize: number | null = null;
  selectedDate: Date | null = null;
  childrenCount: number = 0;
  selectedTime: string | null = null;
  isSmokingArea: boolean | null = null;

  // Seating Type
  showSeatingInfo: string | null = null;
  selectedSeatingType: string | null = null;

  constructor(private labelsService: LabelsService) {
     this.reservationLabels = this.labelsService.getReservationLabels();
  }

  get totalPartySize(): number {
    return (this.partySize ?? 0) + (this.childrenCount ?? 0);
  }

  setActiveTab(tab: ReservationTab): void {
    this.activeTab = tab;
  }

  closeModal(): void {
    this.isClosing = true;
    setTimeout(() => {
      this.closeModalEvent.emit();
    }, 300);
  }

  selectSeating(region: string): void {
    this.selectedSeatingType = region;
    this.activeTab = this.reservationTabs.Details;
  }

  isFindTableComplete(): boolean {
    return (
      this.partySize !== null &&
      this.childrenCount !== null &&
      this.selectedDate !== null &&
      this.selectedTime !== null &&
      typeof this.isSmokingArea === 'boolean'
    );
  }

  goToSeatingTypeTab(): void {
    if (this.isFindTableComplete()) {
      this.activeTab = this.reservationTabs.SeatingType;
    }
  }

  goToDetailsTab(): void {
    if (this.selectedSeatingType) {
      this.activeTab = this.reservationTabs.Details;
    }
  }

  onSmokingAreaChange(value: boolean): void {
    this.isSmokingArea = value;
    if (!value && this.selectedSeatingType === 'Riverside (Smoking)') {
      this.selectedSeatingType = null;
    }
  }

  onCheckout(reservationData: ReservationData): void {
    this.checkoutEvent.emit(reservationData);
  }
}