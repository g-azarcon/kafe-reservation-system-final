import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ReservationSummaryComponent } from './reservation-summary';

// Mock LabelsService
class MockLabelsService {
    getReservationSummaryLabels() {
        return { summary: 'test' };
    }
}

describe('ReservationSummaryComponent', () => {
    let component: ReservationSummaryComponent;
    let fixture: ComponentFixture<ReservationSummaryComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ReservationSummaryComponent],
            providers: [
                provideZonelessChangeDetection(),
                { provide: 'LabelsService', useClass: MockLabelsService }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(ReservationSummaryComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have default input values', () => {
        expect(component.selectedDate).toBeNull();
        expect(component.selectedTime).toBeNull();
        expect(component.partySize).toBeNull();
        expect(component.adultCount).toBeNull();
        expect(component.childrenCount).toBeNull();
        expect(component.selectedSeatingType).toBeNull();
        expect(component.isOpen).toBe(false);
    });

    it('should emit closeModalEvent when closeModal is called', () => {
        spyOn(component.closeModalEvent, 'emit');
        component.closeModal();
        expect(component.closeModalEvent.emit).toHaveBeenCalled();
    });

    it('should accept input values', () => {
        component.selectedDate = new Date('2025-08-04');
        component.selectedTime = '18:00';
        component.partySize = 5;
        component.adultCount = 3;
        component.childrenCount = 2;
        component.selectedSeatingType = 'Window';
        component.isOpen = true;
        expect(component.selectedDate).toEqual(new Date('2025-08-04'));
        expect(component.selectedTime).toBe('18:00');
        expect(component.partySize).toBe(5);
        expect(component.adultCount).toBe(3);
        expect(component.childrenCount).toBe(2);
        expect(component.selectedSeatingType).toBe('Window');
        expect(component.isOpen).toBe(true);
    });
});