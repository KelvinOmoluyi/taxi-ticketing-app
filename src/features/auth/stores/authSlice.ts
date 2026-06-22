import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../types/auth.types';

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

const mockUser: User = {
  id: '1',
  fullName: 'John Doe',
  email: 'john@example.com',
  phone: '+2348012345678',
  nextOfKinPhone: '', // Empty initially to test KYC gate
  nextOfKinName: '',
  nin: '',            // Empty initially to test KYC gate
  kycComplete: false,
};

const initialState: AuthState = {
  isAuthenticated: true,
  user: mockUser,
  isLoading: false,
  error: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    updateUserProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        // Compute if KYC is complete
        state.user.kycComplete = !!(state.user.nin && state.user.nextOfKinPhone);
      }
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setUser, updateUserProfile, logout } = authSlice.actions;

export default authSlice.reducer;
