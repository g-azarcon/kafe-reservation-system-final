import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { HomeComponent } from './home';
import { LabelsService } from '../../shared/services/labels';
import { ReservationData } from '../../shared/interfaces/reservation-data';
import { HomeLabels } from '../../shared/interfaces/home-labels';

// Mock LabelsService
class MockLabelsService {
  getHomeLabels(): HomeLabels {
    return {} as HomeLabels;
  }
}

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        provideZonelessChangeDetection(),
        { 
          provide: LabelsService, 
          useClass: MockLabelsService 
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open reservation modal', () => {
    component.showReservationModal = false;
    component.openReservationModal();
    expect(component.showReservationModal).toBeTruthy();
  });

  it('should close reservation modal', () => {
    component.showReservationModal = true;
    component.closeReservationModal();
    expect(component.showReservationModal).toBeFalsy();
  });

  it('should open summary modal and set reservation data', () => {
    const reservationData: ReservationData = {
      selectedDate: new Date('2025-08-04'),
      selectedTime: '18:00',
      partySize: 4,
      adultCount: 2,
      childrenCount: 2,
      selectedSeatingType: 'Window'
    };
    component.showReservationModal = true;
    component.showSummaryModal = false;
    component.openSummaryModal(reservationData);

    expect(component.showReservationModal).toBeFalsy();
    expect(component.showSummaryModal).toBeTruthy();
    expect(component.selectedDate).toEqual(reservationData.selectedDate);
    expect(component.selectedTime).toEqual(reservationData.selectedTime);
    expect(component.partySize).toEqual(reservationData.partySize);
    expect(component.adultCount).toEqual(reservationData.adultCount);
    expect(component.childrenCount).toEqual(reservationData.childrenCount);
    expect(component.selectedSeatingType).toEqual(reservationData.selectedSeatingType);
  });

  it('should close summary modal', () => {
    component.showSummaryModal = true;
    component.closeSummaryModal();
    expect(component.showSummaryModal).toBeFalsy();
  });
});