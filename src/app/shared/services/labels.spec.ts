import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { LabelsService } from './labels';
import { LABELS } from '../constants/labels';

describe('LabelsService', () => {
    let service: LabelsService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection()]
        });
        service = TestBed.inject(LabelsService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('getHomeLabels should return home labels', () => {
        expect(service.getHomeLabels()).toBe(LABELS.home);
    });

    it('getReservationLabels should return reservation labels', () => {
        expect(service.getReservationLabels()).toBe(LABELS.reservation);
    });

    it('getReservationFindLabels should return reservationFind labels', () => {
        expect(service.getReservationFindLabels()).toBe(LABELS.reservationFind);
    });

    it('getReservationDetailLabels should return reservationDetails labels', () => {
        expect(service.getReservationDetailLabels()).toBe(LABELS.reservationDetails);
    });

    it('getReservationSummaryLabels should return reservationSummary labels', () => {
        expect(service.getReservationSummaryLabels()).toBe(LABELS.reservationSummary);
    });

    it('getReservationSeatingTypeLabels should return reservationSeatingType labels', () => {
        expect(service.getReservationSeatingTypeLabels()).toBe(LABELS.reservationSeatingType);
    });
});