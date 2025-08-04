import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { DateFilterService } from './date-filter';

describe('DateFilterService', () => {
    let service: DateFilterService;

    beforeEach(async() => {
        await TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection()]
        });
        service = TestBed.inject(DateFilterService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should return false if date is null', () => {
        const range = { 
            start: new Date('2025-08-01'), 
            end: new Date('2025-08-31') 
        };
        expect(service.isEnabled(null, range)).toBeFalse();
    });

    it('should return true if date is within range', () => {
        const range = { 
            start: new Date('2025-08-01'), 
            end: new Date('2025-08-31') 
        };
        expect(service.isEnabled(new Date('2025-08-15'), range)).toBeTrue();
    });

    it('should return false if date is before range', () => {
        const range = { 
            start: new Date('2025-08-01'), 
            end: new Date('2025-08-31') 
        };
        expect(service.isEnabled(new Date('2025-07-31'), range)).toBeFalse();
    });

    it('should return false if date is after range', () => {
        const range = { 
            start: new Date('2025-08-01'), 
            end: new Date('2025-08-31') 
        };
        expect(service.isEnabled(new Date('2025-09-01'), range)).toBeFalse();
    });
});