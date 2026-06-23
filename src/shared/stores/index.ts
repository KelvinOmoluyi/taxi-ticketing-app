import { configureStore } from '@reduxjs/toolkit';
import bookingReducer from '../../features/booking/stores/bookingSlice';
import authReducer from '../../features/auth/stores/authSlice';
import tripsReducer from '../../features/trips/stores/tripsSlice';

export const store = configureStore({
  reducer: {
    booking: bookingReducer,
    auth: authReducer,
    trips: tripsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
