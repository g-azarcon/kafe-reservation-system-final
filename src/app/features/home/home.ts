import { Component, Input } from '@angular/core';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { ReservationComponent } from '../reservation/reservation';
import { CommonModule } from '@angular/common';
import { ReservationSummaryComponent } from '../reservation-summary/reservation-summary';
import { ReservationData } from '../../shared/interfaces/reservation-data';
import { LabelsService } from '../../shared/services/labels';
import { HomeLabels } from '../../shared/interfaces/home-labels';

@Component({
  selector: 'home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent, 
    ReservationComponent, 
    ReservationSummaryComponent
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent{
  @Input() partySize: number | null = 1;
  @Input() childrenCount: number | null = 0;
  @Input() adultCount: number | null = 1;

  showReservationModal = false;
  showSummaryModal = false;
  selectedDate: Date | null = new Date();
  selectedTime: string | null = '';
  selectedSeatingType: string | null = '';
  reservationData: ReservationData | undefined;
  homeLabels: HomeLabels;

  constructor(private labelsService: LabelsService) {
    this.homeLabels = this.labelsService.getHomeLabels();
  }

  openReservationModal(): void {
    this.showReservationModal = true;
  }

  closeReservationModal(): void {
    this.showReservationModal = false;
  }

  openSummaryModal(reservationData: ReservationData): void {
    this.showReservationModal = false;
    this.showSummaryModal = true;

    this.selectedDate = reservationData.selectedDate;
    this.selectedTime = reservationData.selectedTime;
    this.partySize = reservationData.partySize;
    this.adultCount = reservationData.adultCount;
    this.childrenCount = reservationData.childrenCount;
    this.selectedSeatingType = reservationData.selectedSeatingType;
  }

  closeSummaryModal(): void {
    this.showSummaryModal = false;
  }
}
