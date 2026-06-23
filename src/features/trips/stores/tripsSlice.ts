import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { TripRecord } from '../types/trip.types';

// Mock user for the trips
const mockUser = {
  id: 'user-123',
  fullName: 'Adebayo Johnson',
  email: 'adebayo@email.com',
  phone: '+234 801 234 5678',
  avatarUrl: null,
  nextOfKinPhone: '08099998888',
  nin: '12345678901',
  kycComplete: true,
};

const MOCK_TRIPS: TripRecord[] = [
  {
    id: 'trip-1',
    pnr: 'BRZ-8F2X9A',
    status: 'upcoming',
    origin: { city: 'Lagos', code: 'LOS', time: '07:00 AM', date: '24 Jun 2026' },
    destination: { city: 'Abuja', code: 'ABV', time: '06:00 PM', date: '24 Jun 2026' },
    duration: '11h 00m',
    ticketDetails: { terminal: 'T1', gate: 'A', seatNumber: '12A', class: 'Business' },
    passenger: mockUser,
    farePaid: 11950,
    colorScheme: 'red',
  },
  {
    id: 'trip-2',
    pnr: 'BRZ-4Y7B2P',
    status: 'upcoming',
    origin: { city: 'Ibadan', code: 'IBA', time: '09:15 AM', date: '28 Jun 2026' },
    destination: { city: 'Port Harcourt', code: 'PHC', time: '08:30 PM', date: '28 Jun 2026' },
    duration: '11h 15m',
    ticketDetails: { terminal: 'T2', gate: 'B', seatNumber: '04C', class: 'Economy' },
    passenger: mockUser,
    farePaid: 9500,
    colorScheme: 'blue',
  },
  {
    id: 'trip-3',
    pnr: 'BRZ-9M1C4K',
    status: 'upcoming',
    origin: { city: 'Abuja', code: 'ABV', time: '06:30 AM', date: '05 Jul 2026' },
    destination: { city: 'Kano', code: 'KAN', time: '02:00 PM', date: '05 Jul 2026' },
    duration: '7h 30m',
    ticketDetails: { terminal: 'T1', gate: 'C', seatNumber: '08B', class: 'Business' },
    passenger: mockUser,
    farePaid: 8200,
    colorScheme: 'lime',
  },
  {
    id: 'trip-4',
    pnr: 'BRZ-2Q8Z5W',
    status: 'completed',
    origin: { city: 'Lagos', code: 'LOS', time: '08:00 AM', date: '10 May 2026' },
    destination: { city: 'Benin City', code: 'BNI', time: '01:30 PM', date: '10 May 2026' },
    duration: '5h 30m',
    ticketDetails: { terminal: 'T3', gate: 'A', seatNumber: '14D', class: 'Economy' },
    passenger: mockUser,
    farePaid: 6500,
    colorScheme: 'darkGreen',
  },
  {
    id: 'trip-5',
    pnr: 'BRZ-7V3N6E',
    status: 'completed',
    origin: { city: 'Enugu', code: 'ENU', time: '10:00 AM', date: '22 Apr 2026' },
    destination: { city: 'Lagos', code: 'LOS', time: '08:00 PM', date: '22 Apr 2026' },
    duration: '10h 00m',
    ticketDetails: { terminal: 'T1', gate: 'D', seatNumber: '02A', class: 'Business' },
    passenger: mockUser,
    farePaid: 12500,
    colorScheme: 'blue',
  },
];

export interface TripsState {
  records: TripRecord[];
}

const initialState: TripsState = {
  records: MOCK_TRIPS,
};

export const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    addTrip: (state, action: PayloadAction<TripRecord>) => {
      // Add to the beginning of the list
      state.records.unshift(action.payload);
    },
    cancelTrip: (state, action: PayloadAction<string>) => {
      const trip = state.records.find(t => t.id === action.payload);
      if (trip) {
        trip.status = 'cancelled';
      }
    },
  },
});

export const { addTrip, cancelTrip } = tripsSlice.actions;

export default tripsSlice.reducer;
