import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ReservationSeatingTypeComponent } from './reservation-seating-type';
import { LabelsService } from '../../shared/services/labels';
import { ReservationService } from '../../shared/services/reservation';

// Mocks
class MockLabelsService {
    getReservationSeatingTypeLabels() {
        return { label: 'test' };
    }
}

class MockReservationService {
    maxSizes = {
        'Main Hall': 12,
        'Bar': 4,
        'Riverside': 8,
        'Riverside (Smoking)': 6
    };
    getLocalDateString(date: Date | string | null) {
        if (!date) return '';
        return typeof date === 'string' ? date : date.toISOString().split('T')[0];
    }
}

describe('ReservationSeatingTypeComponent', () => {
    let component: ReservationSeatingTypeComponent;
    let fixture: ComponentFixture<ReservationSeatingTypeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
        imports: [ReservationSeatingTypeComponent],
            providers: [
                provideZonelessChangeDetection(),
                { provide: LabelsService, useClass: MockLabelsService },
                { provide: ReservationService, useClass: MockReservationService }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(ReservationSeatingTypeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('toggleSeatingInfo should emit correct value', () => {
        spyOn(component.showSeatingInfoChange, 'emit');
        component.showSeatingInfo = null;
        component.toggleSeatingInfo('Main Hall');
        expect(component.showSeatingInfoChange.emit).toHaveBeenCalledWith('Main Hall');
        component.showSeatingInfo = 'Main Hall';
        component.toggleSeatingInfo('Main Hall');
        expect(component.showSeatingInfoChange.emit).toHaveBeenCalledWith(null);
    });

    it('selectSeatingType should emit region', () => {
        spyOn(component.selectSeating, 'emit');
        component.selectSeatingType('Bar');
        expect(component.selectSeating.emit).toHaveBeenCalledWith('Bar');
    });

    it('isTypeDisabled should return true if not available', () => {
        const type = { region: 'Main Hall', description: '', available: false };
        expect(component.isTypeDisabled(type)).toBeTrue();
    });

    it('isTypeDisabled should return true for smoking area mismatch', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        component.isSmokingArea = true;
        expect(component.isTypeDisabled(type)).toBeTrue();
        component.isSmokingArea = false;
        const smokingType = { region: 'Riverside (Smoking)', description: '', available: true };
        expect(component.isTypeDisabled(smokingType)).toBeTrue();
    });

    it('isTypeDisabled should return true if partySize exceeds max', () => {
        const type = { region: 'Bar', description: '', available: true };
        component.partySize = 10;
        expect(component.isTypeDisabled(type)).toBeTrue();
    });

    it('isTypeDisabled should return true if isTypeFull returns true', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        spyOn(component, 'isTypeFull').and.returnValue(true);
        expect(component.isTypeDisabled(type)).toBeTrue();
    });

    it('isTypeDisabled should return false for valid type', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        component.partySize = 2;
        component.isSmokingArea = null;
        spyOn(component, 'isTypeFull').and.returnValue(false);
        expect(component.isTypeDisabled(type)).toBeFalse();
    });

    it('isTypeSelected should return true if selected and not disabled', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        component.selectedSeatingType = 'Main Hall';
        spyOn(component, 'isTypeDisabled').and.returnValue(false);
        expect(component.isTypeSelected(type)).toBeTrue();
    });

    it('isTypeSelected should return false if not selected', () => {
        const type = { region: 'Bar', description: '', available: true };
        component.selectedSeatingType = 'Main Hall';
        spyOn(component, 'isTypeDisabled').and.returnValue(false);
        expect(component.isTypeSelected(type)).toBeFalse();
    });

    it('isTypeSelected should return false if disabled', () => {
        const type = { region: 'Bar', description: '', available: true };
        component.selectedSeatingType = 'Bar';
        spyOn(component, 'isTypeDisabled').and.returnValue(true);
        expect(component.isTypeSelected(type)).toBeFalse();
    });

    it('should return false if partySize and childrenCount are null or undefined', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        component.partySize = null;
        component.selectedSeatingType = 'Main Hall';
        spyOn(component, 'isTypeDisabled').and.returnValue(true);
        expect(component.isTypeSelected(type)).toBeFalse();
    });

    it('isTypeFull should return false if required fields are missing', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        component.selectedDate = null;
        expect(component.isTypeFull(type)).toBeFalse();
        component.selectedDate = new Date();
        component.selectedTime = null;
        expect(component.isTypeFull(type)).toBeFalse();
        component.selectedTime = '18:00';
        component.partySize = null;
        expect(component.isTypeFull(type)).toBeFalse();
    });

    it('isTypeFull should return true if partySize exceeds max', () => {
        const type = { region: 'Bar', description: '', available: true };
        component.selectedDate = new Date();
        component.selectedTime = '18:00';
        component.partySize = 10;
        expect(component.isTypeFull(type)).toBeTrue();
    });

    it('isTypeFull should return true if reservedCount + partySize exceeds max', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        component.selectedDate = new Date('2025-08-04');
        component.selectedTime = '18:00';
        component.partySize = 10;
        const reservations = [
        { selectedSeatingType: 'Main Hall', selectedDate: '2025-08-04', selectedTime: '18:00', partySize: 5 }
        ];
        spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(reservations));
        expect(component.isTypeFull(type)).toBeTrue();
    });

    it('isTypeFull should return false if reservedCount + partySize does not exceed max', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        component.selectedDate = new Date('2025-08-04');
        component.selectedTime = '18:00';
        component.partySize = 2;
        const reservations = [
        { selectedSeatingType: 'Main Hall', selectedDate: '2025-08-04', selectedTime: '18:00', partySize: 5 }
        ];
        spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(reservations));
        expect(component.isTypeFull(type)).toBeFalse();
    });

    it('getSeatsLeft should return max if required fields are missing', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        component.selectedDate = null;
        component.selectedTime = null;
        expect(component.getSeatsLeft(type)).toBe(12);
    });

    it('getSeatsLeft should return correct seats left', () => {
        const type = { region: 'Main Hall', description: '', available: true };
        component.selectedDate = new Date('2025-08-04');
        component.selectedTime = '18:00';
        const reservations = [
        { selectedSeatingType: 'Main Hall', selectedDate: '2025-08-04', selectedTime: '18:00', partySize: 5 }
        ];
        spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(reservations));
        expect(component.getSeatsLeft(type)).toBe(7);
    });
});