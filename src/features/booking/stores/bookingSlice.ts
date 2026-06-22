import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SeatModel } from '../../seat-selection/types';

export interface BookingState {
  selectedSeats: SeatModel[];
  totalFare: number;
  tripId: string | null;
  promoCode: string | null;
  discountAmount: number;
}

const initialState: BookingState = {
  selectedSeats: [],
  totalFare: 0,
  tripId: null, // this would usually be set when you select a trip, before seat selection
  promoCode: null,
  discountAmount: 0,
};

export const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setBookingSeats: (state, action: PayloadAction<{ seats: SeatModel[], totalFare: number }>) => {
      state.selectedSeats = action.payload.seats;
      state.totalFare = action.payload.totalFare;
    },
    applyPromoCode: (state, action: PayloadAction<{ code: string, discount: number }>) => {
      state.promoCode = action.payload.code;
      state.discountAmount = action.payload.discount;
    },
    removePromoCode: (state) => {
      state.promoCode = null;
      state.discountAmount = 0;
    },
    clearBooking: (state) => {
      state.selectedSeats = [];
      state.totalFare = 0;
      state.tripId = null;
      state.promoCode = null;
      state.discountAmount = 0;
    },
    setTrip: (state, action: PayloadAction<string>) => {
      state.tripId = action.payload;
    }
  },
});

export const { setBookingSeats, applyPromoCode, removePromoCode, clearBooking, setTrip } = bookingSlice.actions;

export default bookingSlice.reducer;
