import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { LabelsService } from '../../shared/services/labels';
import { ReservationSummary } from '../../shared/interfaces/reservation-summary';

@Component({
  selector: 'reservation-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reservation-summary.html',
  styleUrls: ['./reservation-summary.scss']
})
export class ReservationSummaryComponent {
  @Input() selectedDate: Date | null = null;
  @Input() selectedTime: string | null = null;
  @Input() partySize: number | null = null;
  @Input() adultCount: number | null = null;
  @Input() childrenCount: number | null = null;
  @Input() selectedSeatingType: string | null = null;
  @Input() isOpen = false;
  @Output() closeModalEvent = new EventEmitter<void>();

  reservationSummaryLabels: ReservationSummary;

  constructor(private labelsService: LabelsService) {
    this.reservationSummaryLabels = this.labelsService.getReservationSummaryLabels();
  }
  
  closeModal(): void {
    this.closeModalEvent.emit();
  }
}
