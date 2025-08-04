import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ReservationComponent } from './reservation';
import { LabelsService } from '../../shared/services/labels';
import { ReservationTab } from '../../shared/enums/reservation-tab';
import { ReservationData } from '../../shared/interfaces/reservation-data';

class MockLabelsService {
  getReservationLabels() {
    return {} as any;
  }
  getReservationFindLabels() {
    return {} as any;
  }
}

describe('ReservationComponent', () => {
  let component: ReservationComponent;
  let fixture: ComponentFixture<ReservationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationComponent],
      providers: [
        provideZonelessChangeDetection(),
        { provide: LabelsService, useClass: MockLabelsService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ReservationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should calculate totalPartySize', () => {
    component.partySize = 2;
    component.childrenCount = 3;
    expect(component.totalPartySize).toBe(5);
  });

  it('should set active tab', () => {
    component.setActiveTab(ReservationTab.SeatingType);
    expect(component.activeTab).toBe(ReservationTab.SeatingType);
  });

  it('should close modal and emit event', (done) => {
    const spy = spyOn(component.closeModalEvent, 'emit');
    component.closeModal();
    expect(component.isClosing).toBeTrue();
    setTimeout(() => {
      expect(spy).toHaveBeenCalled();
      done();
    }, 350);
  });

  it('should select seating and set tab', () => {
    component.selectSeating('Window');
    expect(component.selectedSeatingType).toBe('Window');
    expect(component.activeTab).toBe(component.reservationTabs.Details);
  });

  it('should validate find table completion', () => {
    component.partySize = 2;
    component.childrenCount = 1;
    component.selectedDate = new Date();
    component.selectedTime = '18:00';
    component.isSmokingArea = true;
    expect(component.isFindTableComplete()).toBeTrue();
  });

  it('should go to seating type tab if find table is complete', () => {
    spyOn(component, 'isFindTableComplete').and.returnValue(true);
    component.goToSeatingTypeTab();
    expect(component.activeTab).toBe(component.reservationTabs.SeatingType);
  });

  it('should not go to seating type tab if find table is incomplete', () => {
    spyOn(component, 'isFindTableComplete').and.returnValue(false);
    component.activeTab = ReservationTab.FindTable;
    component.goToSeatingTypeTab();
    expect(component.activeTab).toBe(ReservationTab.FindTable);
  });

  it('should go to details tab if seating type is selected', () => {
    component.selectedSeatingType = 'Window';
    component.goToDetailsTab();
    expect(component.activeTab).toBe(component.reservationTabs.Details);
  });

  it('should not go to details tab if seating type is not selected', () => {
    component.selectedSeatingType = null;
    component.activeTab = ReservationTab.SeatingType;
    component.goToDetailsTab();
    expect(component.activeTab).toBe(ReservationTab.SeatingType);
  });

  it('should handle smoking area change', () => {
    component.selectedSeatingType = 'Riverside (Smoking)';
    component.onSmokingAreaChange(false);
    expect(component.isSmokingArea).toBeFalse();
    expect(component.selectedSeatingType).toBeNull();
  });

  it('should emit checkout event', () => {
    const spy = spyOn(component.checkoutEvent, 'emit');
    const data = {} as ReservationData;
    component.onCheckout(data);
    expect(spy).toHaveBeenCalledWith(data);
  });
});