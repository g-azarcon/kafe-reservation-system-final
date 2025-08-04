import { Injectable } from '@angular/core';
import { LABELS } from '../constants/labels';

@Injectable({
  providedIn: 'root'
})
export class LabelsService {
  
  getHomeLabels() {
    return LABELS.home;
  }

  getReservationLabels() {
    return LABELS.reservation;
  }

  getReservationFindLabels() {
    return LABELS.reservationFind;
  }

  getReservationDetailLabels() {
    return LABELS.reservationDetails;
  }

  getReservationSummaryLabels() {
    return LABELS.reservationSummary;
  }

  getReservationSeatingTypeLabels() {
    return LABELS.reservationSeatingType;
  }

}
