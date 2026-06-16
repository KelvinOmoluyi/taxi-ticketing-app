import { User } from '../types/auth.types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockUser: User = {
  id: '1',
  fullName: 'John Doe',
  email: 'john@example.com',
  phone: '+1234567890',
};

export const authService = {
  async mockLogin(email?: string, password?: string): Promise<User> {
    await delay(1500);
    return mockUser;
  },

  async mockSignup(data: any): Promise<User> {
    await delay(1500);
    return { ...mockUser, ...data, id: Math.random().toString() };
  },

  async mockSendOTP(phone: string): Promise<{ success: true }> {
    await delay(1000);
    return { success: true };
  },

  async mockVerifyOTP(phone: string, otp: string): Promise<User> {
    await delay(1500);
    // TEMPORARILY DISABLED FOR SCREEN RECORDING
    // if (otp !== '123456') throw new Error('Invalid OTP');
    return mockUser;
  },

  async mockForgotPassword(email: string): Promise<{ success: true }> {
    await delay(1500);
    return { success: true };
  }
};
