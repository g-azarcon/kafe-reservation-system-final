import { HomeLabels } from '../interfaces/home-labels';
import { ReservationDetails } from '../interfaces/reservation-details';
import { ReservationFindLabels } from '../interfaces/reservation-find';
import { ReservationLabels } from '../interfaces/reservation-labels';
import { ReservationSeatingTypeLabels } from '../interfaces/reservation-seating-type';
import { ReservationSummary } from '../interfaces/reservation-summary';

export const LABELS: { 
  home: HomeLabels 
  reservation: ReservationLabels
  reservationFind: ReservationFindLabels,
  reservationDetails: ReservationDetails,
  reservationSummary: ReservationSummary,
  reservationSeatingType: ReservationSeatingTypeLabels
} = {
  home: {
    heading: 'Welcome to Kafè',
    description: 'Enjoy our menu and reserve your table today.',
    reserveButton: 'Reserve Now'
  },
  reservation: {
    title: 'Reservation at Kafè',
    description: 'Fill in your details to reserve a spot at the popular Andorran restaurant in Manhattan.',
    findTable: '1. FIND A TABLE',
    selectSeatingType: '2. SELECT A SEATING TYPE',
    yourDetails: '3. YOUR DETAILS'
  },
  reservationFind: {
    errorCompleteDetails: 'Please complete all details to proceed.',
    errorChildrenMustHaveAdult: 'Children must be accompanied by at least one adult.',
    adults: 'Adults',
    children: 'Children',
    selectDate: 'Select a date',
    time: 'Time',
    smokingArea: 'Would you be needing a smoking area?',
    yes: 'Yes',
    no: 'No',
    checkAvailability: 'Check Availability'
  },
  reservationDetails: {
    alertMessage: 'Please fill out all required fields correctly.',
    checkout: 'Checkout'
  },
  reservationSummary: {
    restaurantName: 'Kafè - Manhattan',
    alertMessage: 'Confirmed! Your table at Kafè - Manhattan has been secured. See you then!',
    noSeatingSelected: 'No seating selected',
    location: 'Manhattan, Lower East Side',
    whatToKnowTitle: 'What to know before you go',
    diningInfoTitle: 'Important dining information',
    diningInfo: 'We have a 15 minute grace period. Please call us if you are running late.We may contact you about this reservation, so please ensure your email and phone number are up to date.',
    noteTitle: 'A note from the restaurant',
    note: 'Thank you for your reservation, we can’t wait to see you! To cancel or adjust your reservation, please do so 24 hours in advance to help us plan. For special or last-minute circumstances, please call us at 000-112-2200. Thank you!'
  },
  reservationSeatingType: {
    optionsAvailable: 'The following options are available for a reservation on',
    infoButton: 'Show Info',
    onlySeatsLeft: 'Only {seats} seat{plural} left for this time slot. Please check a different region, date, or time that matches your group.',
    fullyBooked: "Unfortunately, we're fully booked at the moment. Please check a different region, date, or time that matches your group.",
    select: 'Select',
    unavailable: 'Unavailable'
  }
};