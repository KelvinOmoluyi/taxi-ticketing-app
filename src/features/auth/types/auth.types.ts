export interface LoginFormData { email: string; password: string; }
export interface SignupFormData { fullName: string; email: string; phone: string; password: string; confirmPassword: string; }
export interface AuthState { isAuthenticated: boolean; user: User | null; isLoading: boolean; error: string | null; }
export type KycStatus = 'incomplete' | 'pending' | 'verified';
export interface User { 
  id: string; 
  fullName: string; 
  email: string; 
  phone: string; 
  avatarUrl?: string;
  nextOfKinPhone?: string;
  nextOfKinName?: string;
  nin?: string;
  dateOfBirth?: string;
  gender?: string;
  kycComplete?: boolean;
}
