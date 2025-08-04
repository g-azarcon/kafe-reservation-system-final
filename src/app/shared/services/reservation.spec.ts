import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ReservationService } from './reservation';
import { ReservationData } from '../interfaces/reservation-data';

describe('ReservationService', () => {
    let service: ReservationService;

    beforeEach(async() => {
        await TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection()]
        });
        service = TestBed.inject(ReservationService);
        
        // clear localStorage before each test
        localStorage.removeItem('reservations');
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should have correct maxSizes', () => {
        expect(service.maxSizes).toEqual({
            'Main Hall': 12,
            'Bar': 4,
            'Riverside': 8,
            'Riverside (Smoking)': 6
        });
    });

    it('getLocalDateString should return empty string for null', () => {
        expect(service.getLocalDateString(null)).toBe('');
    });

    it('getLocalDateString should format Date object', () => {
        const date = new Date(2025, 7, 4);
        expect(service.getLocalDateString(date)).toBe('2025-08-04');
    });

    it('getLocalDateString should format string date', () => {
        expect(service.getLocalDateString('2025-08-04')).toBe('2025-08-04');
    });

    it('saveReservation should save data to localStorage', () => {
        const data: ReservationData = {
            selectedDate: new Date('2025-08-04'),
            selectedTime: '18:00',
            partySize: 2,
            adultCount: 2,
            childrenCount: 0,
            selectedSeatingType: 'Main Hall'
        };
        service.saveReservation(data);
        
        const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
        expect(reservations.length).toBe(1);
    });

    it('saveReservation should append to existing reservations', () => {
        const data1: ReservationData = {
            selectedDate: new Date('2025-08-04'),
            selectedTime: '18:00',
            partySize: 2,
            adultCount: 2,
            childrenCount: 0,
            selectedSeatingType: 'Main Hall'
        };
        const data2: ReservationData = {
            selectedDate: new Date('2025-08-04'),
            selectedTime: '19:00',
            partySize: 3,
            adultCount: 2,
            childrenCount: 1,
            selectedSeatingType: 'Bar'
        };
        service.saveReservation(data1);
        service.saveReservation(data2);

        const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
        expect(reservations.length).toBe(2);
    });
});