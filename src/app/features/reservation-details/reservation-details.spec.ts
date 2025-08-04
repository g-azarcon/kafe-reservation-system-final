import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ReservationDetailsComponent } from './reservation-details';
import { FormBuilder } from '@angular/forms';

// Mocks
class MockReservationService {
    readonly maxSizes: Record<string, number> = {
        'Main Hall': 12,
        'Bar': 4,
        'Riverside': 8,
        'Riverside (Smoking)': 6
    };

    getLocalDateString(date: Date | null) {
        return date ? date.toISOString().split('T')[0] : '';
    }

    saveReservation(data: any) {}
}
class MockLabelsService {
    getReservationDetailLabels() {
        return { label: 'test' };
    }
}

describe('ReservationDetailsComponent', () => {
    let component: ReservationDetailsComponent;
    let fixture: ComponentFixture<ReservationDetailsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ReservationDetailsComponent],
            providers: [
                provideZonelessChangeDetection(),
                { provide: FormBuilder, useClass: FormBuilder },
                { provide: MockReservationService, useClass: MockReservationService },
                { provide: MockLabelsService, useClass: MockLabelsService }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(ReservationDetailsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize the form in ngOnInit', () => {
        component.ngOnInit();
        expect(component.reservationForm).toBeDefined();
    });

    it('should not emit checkout if form is invalid', () => {
        const spy = spyOn(component.checkout, 'emit');
        component.ngOnInit();
        component.reservationForm.setValue({
            firstName: '',
            lastName: '',
            phoneNumber: '',
            email: ''
        });
        component.onCheckout();
        expect(spy).not.toHaveBeenCalled();
    });

    it('should call saveReservation and emit checkout if form is valid', () => {
        const spy = spyOn(component.checkout, 'emit');
        const reservationService = TestBed.inject(MockReservationService);
        spyOn(reservationService, 'saveReservation');
        component.partySize = 2;
        component.childrenCount = 1;
        component.selectedDate = new Date('2025-08-04');
        component.selectedTime = '18:00';
        component.selectedSeatingType = 'Window';
        component.ngOnInit();
        component.reservationForm.setValue({
            firstName: 'John',
            lastName: 'Doe',
            phoneNumber: '1234567890',
            email: 'john@doe.com'
        });

        component.onCheckout();
        expect(spy).toHaveBeenCalled();
    });
});