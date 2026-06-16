import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SeatModel } from '../../seat-selection/types';

export interface PassengerDetails {
  fullName: string;
  email: string;
  phone: string;
  nextOfKinPhone: string;
  nin?: string;
}

export interface BookingState {
  selectedSeats: SeatModel[];
  totalFare: number;
  passengerDetails: PassengerDetails | null;
  tripId: string | null;
}

const initialState: BookingState = {
  selectedSeats: [],
  totalFare: 0,
  passengerDetails: null,
  tripId: null, // this would usually be set when you select a trip, before seat selection
};

export const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setBookingSeats: (state, action: PayloadAction<{ seats: SeatModel[], totalFare: number }>) => {
      state.selectedSeats = action.payload.seats;
      state.totalFare = action.payload.totalFare;
    },
    setPassengerDetails: (state, action: PayloadAction<PassengerDetails>) => {
      state.passengerDetails = action.payload;
    },
    clearBooking: (state) => {
      state.selectedSeats = [];
      state.totalFare = 0;
      state.passengerDetails = null;
    },
    setTrip: (state, action: PayloadAction<string>) => {
      state.tripId = action.payload;
    }
  },
});

export const { setBookingSeats, setPassengerDetails, clearBooking, setTrip } = bookingSlice.actions;

export default bookingSlice.reducer;
