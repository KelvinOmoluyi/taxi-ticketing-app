import { User } from '@/features/auth/types/auth.types';

export type TripStatus = 'upcoming' | 'completed' | 'cancelled';

export interface TicketDetails {
  terminal: string;
  gate: string;
  seatNumber: string;
  class: string; // e.g., 'Business', 'Economy'
}

export interface TripLocation {
  city: string;
  code: string; // e.g., 'DAC', 'KCB'
  time: string; // e.g., '8:15 AM'
  date: string; // e.g., '16 June 2025'
}

export interface TripRecord {
  id: string;
  pnr: string;
  status: TripStatus;
  origin: TripLocation;
  destination: TripLocation;
  duration: string;
  ticketDetails: TicketDetails;
  passenger: User;
  farePaid: number;
  colorScheme: 'red' | 'blue' | 'lime' | 'darkGreen'; // Visual flavor for the stacked card
}
