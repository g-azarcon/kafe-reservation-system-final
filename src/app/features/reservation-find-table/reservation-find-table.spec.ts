import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ReservationFindTableComponent } from './reservation-find-table';
import { LabelsService } from '../../shared/services/labels';

class MockLabelsService {
  getReservationFindLabels() {
    return { label: 'test' };
  }
}

describe('ReservationFindTableComponent', () => {
    let component: ReservationFindTableComponent;
    let fixture: ComponentFixture<ReservationFindTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ReservationFindTableComponent],
            providers: [
                provideZonelessChangeDetection(),
                { provide: LabelsService, useClass: MockLabelsService }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(ReservationFindTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('filteredAdultSizes should filter correctly', () => {
        component.adultSizes = [1, 2, 3, 10];
        component.childrenCount = 3;
        expect(component.filteredAdultSizes).toEqual([1, 2, 3, 10].filter(size => size + 3 <= 12));
    });

    it('filteredChildrenSizes should filter correctly', () => {
        component.childrenSizes = [1, 2, 3, 10];
        component.partySize = 2;
        expect(component.filteredChildrenSizes).toEqual([1, 2, 3, 10].filter(size => size + 2 <= 12));
    });

    it('filteredChildrenSizes should use 0 if partySize is null', () => {
        component.childrenSizes = [1, 2, 3];
        component.partySize = null;
        expect(component.filteredChildrenSizes).toEqual([1, 2, 3].filter(size => size + 0 <= 12));
    });

    it('decrementAdults should decrease partySize and emit', () => {
        component.partySize = 2;
        spyOn(component.partySizeChange, 'emit');
        component.decrementAdults();
        expect(component.partySize).toBe(1);
        expect(component.partySizeChange.emit).toHaveBeenCalledWith(1);
    });

    it('decrementAdults should not decrease if partySize is 1', () => {
        component.partySize = 1;
        spyOn(component.partySizeChange, 'emit');
        component.decrementAdults();
        expect(component.partySize).toBe(1);
        expect(component.partySizeChange.emit).not.toHaveBeenCalled();
    });

    it('decrementAdults should use 0 if partySize is null', () => {
        component.partySize = null;
        spyOn(component.partySizeChange, 'emit');
        component.decrementAdults();
        expect(component.partySizeChange.emit).not.toHaveBeenCalled();
    });

    it('incrementAdults should increase partySize and emit', () => {
        component.partySize = 5;
        component.childrenCount = 6;
        spyOn(component.partySizeChange, 'emit');
        component.incrementAdults();
        expect(component.partySize).toBe(6);
        expect(component.partySizeChange.emit).toHaveBeenCalledWith(6);
    });

    it('incrementAdults should not increase if total >= 12', () => {
        component.partySize = 10;
        component.childrenCount = 2;
        spyOn(component.partySizeChange, 'emit');
        component.incrementAdults();
        expect(component.partySize).toBe(10);
        expect(component.partySizeChange.emit).not.toHaveBeenCalled();
    });

    it('incrementAdults should use 0 if partySize and childrenCount are null', () => {
        component.partySize = null;
        component.childrenCount = null;
        spyOn(component.partySizeChange, 'emit');
        component.incrementAdults();
        expect(component.partySizeChange.emit).toHaveBeenCalledWith(1);
    });

    it('decrementChildren should decrease childrenCount and emit', () => {
        component.childrenCount = 2;
        spyOn(component.childrenCountChange, 'emit');
        component.decrementChildren();
        expect(component.childrenCount).toBe(1);
        expect(component.childrenCountChange.emit).toHaveBeenCalledWith(1);
    });

    it('decrementChildren should not decrease if childrenCount is 0', () => {
        component.childrenCount = 0;
        spyOn(component.childrenCountChange, 'emit');
        component.decrementChildren();
        expect(component.childrenCount).toBe(0);
        expect(component.childrenCountChange.emit).not.toHaveBeenCalled();
    });

    it('decrementChildren should use 0 if childrenCount is null', () => {
        component.childrenCount = null;
        spyOn(component.childrenCountChange, 'emit');
        component.decrementChildren();
        expect(component.childrenCountChange.emit).not.toHaveBeenCalled();
    });

    it('incrementChildren should increase childrenCount and emit', () => {
        component.partySize = 5;
        component.childrenCount = 6;
        spyOn(component.childrenCountChange, 'emit');
        component.incrementChildren();
        expect(component.childrenCount).toBe(7);
        expect(component.childrenCountChange.emit).toHaveBeenCalledWith(7);
    });

    it('incrementChildren should not increase if total >= 12', () => {
        component.partySize = 10;
        component.childrenCount = 2;
        spyOn(component.childrenCountChange, 'emit');
        component.incrementChildren();
        expect(component.childrenCount).toBe(2);
        expect(component.childrenCountChange.emit).not.toHaveBeenCalled();
    });

    it('incrementChildren should use 0 if partySize and childrenCount are null', () => {
        component.partySize = null;
        component.childrenCount = null;
        spyOn(component.childrenCountChange, 'emit');
        component.incrementChildren();
        expect(component.childrenCountChange.emit).toHaveBeenCalledWith(1);
    });

    it('checkAvailabilityHandler should show error if required fields are missing', () => {
        component.partySize = null;
        component.selectedDate = null;
        component.selectedTime = null;
        component.isSmokingArea = null;
        component.showError = false;
        spyOn(component.checkAvailability, 'emit');
        component.checkAvailabilityHandler();
        expect(component.showError).toBeTrue();
        expect(component.checkAvailability.emit).not.toHaveBeenCalled();
    });

    it('checkAvailabilityHandler should emit if all fields are present', () => {
        component.partySize = 2;
        component.selectedDate = new Date();
        component.selectedTime = '18:00';
        component.isSmokingArea = true;
        component.showError = true;
        spyOn(component.checkAvailability, 'emit');
        component.checkAvailabilityHandler();
        expect(component.showError).toBeFalse();
        expect(component.checkAvailability.emit).toHaveBeenCalled();
    });

    it('getReservedCount should return correct count', () => {
        const date = new Date('2025-08-04');
        const reservations = [
            { selectedSeatingType: 'Window', selectedDate: date.toISOString(), selectedTime: '18:00', partySize: 2 },
            { selectedSeatingType: 'Window', selectedDate: date.toISOString(), selectedTime: '18:00', partySize: 3 },
            { selectedSeatingType: 'Bar', selectedDate: date.toISOString(), selectedTime: '18:00', partySize: 1 }
        ];
        spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(reservations));
        const count = component.getReservedCount('Window', date, '18:00');
        expect(count).toBe(5);
    });
});