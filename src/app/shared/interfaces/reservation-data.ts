export interface ReservationData {
  selectedDate: Date | null;
  selectedTime: string | null;
  partySize: number | null;
  adultCount: number;
  childrenCount: number;
  selectedSeatingType: string | null;
}