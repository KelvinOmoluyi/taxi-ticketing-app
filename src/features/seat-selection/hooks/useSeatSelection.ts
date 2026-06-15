import { useState, useCallback } from 'react';
import type { SeatModel } from '../types';

export function useSeatSelection(maxSeats: number = 4) {
  const [selectedSeats, setSelectedSeats] = useState<SeatModel[]>([]);

  const toggleSeat = useCallback((seat: SeatModel) => {
    if (seat.status === 'booked' || seat.type === 'driver' || seat.type === 'empty') return;

    setSelectedSeats((prev) => {
      const isSelected = prev.some((s) => s.id === seat.id);
      if (isSelected) {
        return prev.filter((s) => s.id !== seat.id);
      }
      
      if (prev.length >= maxSeats) {
        // Option 1: Replace oldest
        // return [...prev.slice(1), seat];
        // Option 2: Reject
        // Alert.alert('Seat Limit Reached', `You can only select up to ${maxSeats} seats.`);
        return prev;
      }
      return [...prev, seat];
    });
  }, [maxSeats]);

  const clearSelection = useCallback(() => {
    setSelectedSeats([]);
  }, []);

  const totalFare = selectedSeats.reduce((sum, seat) => sum + (seat.price ?? 0), 0);

  return {
    selectedSeats,
    toggleSeat,
    clearSelection,
    totalFare,
    maxSeatsReached: selectedSeats.length >= maxSeats,
  };
}
