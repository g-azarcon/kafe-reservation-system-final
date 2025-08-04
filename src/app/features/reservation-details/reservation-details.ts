import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReservationData } from '../../shared/interfaces/reservation-data';
import { ReservationService } from '../../shared/services/reservation';
import { LabelsService } from '../../shared/services/labels';
import { ReservationDetails } from '../../shared/interfaces/reservation-details';

@Component({
  selector: 'reservation-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './reservation-details.html',
  styleUrls: ['./reservation-details.scss']
})
export class ReservationDetailsComponent implements OnInit {
  @Input() firstName: string = '';
  @Input() lastName: string = '';
  @Input() phoneNumber: string = '';
  @Input() email: string = '';
  @Input() selectedDate: Date | null = null;
  @Input() selectedTime: string | null = null;
  @Input() partySize: number | null = null;
  @Input() childrenCount: number | null = null;
  @Input() selectedSeatingType: string | null = null;
  @Output() checkout = new EventEmitter<ReservationData>();

  reservationForm!: FormGroup;
  reservationDetailsLabels: ReservationDetails;

  constructor(
    private fb: FormBuilder, 
    private reservationService: ReservationService,
    private labelsService: LabelsService
  ) {
    this.reservationDetailsLabels = this.labelsService.getReservationDetailLabels();
  }

  ngOnInit(): void {
    this.reservationForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.pattern('^[A-Za-z\\s\\-]+$')]],
      lastName: ['', [Validators.required, Validators.pattern('^[A-Za-z\\s\\-]+$')]],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9\\-\\+\\s]{10,15}$')]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onCheckout(): void {
    const totalPartySize = (this.partySize ?? 0) + (this.childrenCount ?? 0);

    if (this.reservationForm.valid) {
      const reservationData: ReservationData = {
        ...this.reservationForm.value,
        selectedDate: this.reservationService.getLocalDateString(this.selectedDate),
        selectedTime: this.selectedTime,
        partySize: totalPartySize,
        adultCount: this.partySize,
        childrenCount: this.childrenCount,
        selectedSeatingType: this.selectedSeatingType
      };

      this.reservationService.saveReservation(reservationData);
      this.checkout.emit(reservationData); 
    }
  }
}
