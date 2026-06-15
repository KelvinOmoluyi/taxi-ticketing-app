export type SeatStatus = 'available' | 'booked' | 'selected';
export type SeatType = 'standard' | 'vip' | 'driver' | 'empty';

export interface SeatModel {
  id: string;
  row: number;
  column: number;
  status: SeatStatus;
  type: SeatType;
  price?: number;
  label?: string; // e.g. "1A", "Driver"
}

export interface BusLayout {
  id: string;
  name: string; // e.g. "Lagos BRT Yutong Standard"
  rows: number;
  columns: number;
  seats: SeatModel[];
}
