import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { DatepickerComponent } from './datepicker';
import { DateFilterService } from '../../../core/date-filter';

class MockDateFilterService {
    isEnabled(date: Date | null, range: any): boolean {
        return !!date;
    }
}

describe('DatepickerComponent', () => {
    let component: DatepickerComponent;
    let fixture: ComponentFixture<DatepickerComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DatepickerComponent],
            providers: [
                provideZonelessChangeDetection(),
                { provide: DateFilterService, useClass: MockDateFilterService }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(DatepickerComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have default selectedDate', () => {
        expect(component.selectedDate).toEqual(new Date(2025, 6, 24));
    });

    it('should have correct minDate and maxDate', () => {
        expect(component.minDate).toEqual(new Date(2025, 0, 1));
        expect(component.maxDate).toEqual(new Date(2025, 6, 31));
    });

    it('dateFilter should call dateFilterService.isEnabled', () => {
        const spy = spyOn(component['dateFilterService'], 'isEnabled').and.returnValue(true);
        const date = new Date(2025, 6, 25);
        const result = component.dateFilter(date);
        expect(spy).toHaveBeenCalled();
        expect(result).toBeTrue();
    });

    it('onDateChange should emit dateChange event', () => {
        spyOn(component.dateChange, 'emit');
        const event = { value: new Date(2025, 6, 26) };
        component.onDateChange(event);
        expect(component.dateChange.emit).toHaveBeenCalledWith(event.value);
    });
});