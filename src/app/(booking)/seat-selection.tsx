import React, { useMemo, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';

import { useTheme } from '@/design-system/theme';
import { ScreenContainer } from '@/shared/components/ScreenContainer';
import { IconButton } from '@/shared/components/IconButton';
import {
  SeatMap,
  SeatLegend,
  SeatSelectionFooter,
} from '@/features/seat-selection/components';
import { useSeatSelection } from '@/features/seat-selection/hooks/useSeatSelection';
import { useAppDispatch, useAppSelector } from '@/shared/stores/hooks';
import { setBookingSeats } from '@/features/booking/stores/bookingSlice';
import type { BusLayout, SeatModel, SeatStatus, SeatType } from '@/features/seat-selection/types';
import { KycGateSheet } from '@/features/booking/components/KycGateSheet';

// Mock generator for a 50-seater BRT (2x2 layout with aisle)
function generateBRTLayout(): BusLayout {
  const seats: SeatModel[] = [];
  let seatIdCounter = 1;

  for (let row = 0; row < 12; row++) {
    // 5 positions: left-window, left-aisle, aisle, right-aisle, right-window
    for (let col = 0; col < 5; col++) {
      if (col === 2) {
        // Aisle space
        if (row === 11) {
          // Back row usually has a seat in the middle
          seats.push({
            id: `seat-${seatIdCounter++}`,
            row,
            column: col,
            status: 'available',
            type: 'standard',
            price: 500,
          });
        } else {
          // Empty aisle
          seats.push({
            id: `empty-${row}-${col}`,
            row,
            column: col,
            status: 'available',
            type: 'empty',
          });
        }
      } else {
        // Randomly assign some seats as booked for demonstration
        const isBooked = Math.random() > 0.8;
        seats.push({
          id: `seat-${seatIdCounter++}`,
          row,
          column: col,
          status: isBooked ? 'booked' : 'available',
          type: 'standard',
          price: 500,
        });
      }
    }
  }

  // Add the driver's seat up front (row -1, col 4)
  seats.push({
    id: 'driver',
    row: -1,
    column: 4,
    status: 'booked',
    type: 'driver',
  });
  // Pad the rest of the front row with empty spaces
  for (let col = 0; col < 4; col++) {
    seats.push({ id: `empty--1-${col}`, row: -1, column: col, status: 'available', type: 'empty' });
  }

  return {
    id: 'brt-01',
    name: 'Primero BRT Standard',
    rows: 13,
    columns: 5,
    seats,
  };
}

export default function SeatSelectionScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  
  // Note: normally this would come from an API query
  const layout = useMemo(() => generateBRTLayout(), []);
  
  const { selectedSeats, toggleSeat, totalFare } = useSeatSelection(4);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [showKycGate, setShowKycGate] = useState(false);

  const handleContinue = () => {
    dispatch(setBookingSeats({ seats: selectedSeats, totalFare }));
    
    // KYC Gate Logic
    if (user && (!user.nin || !user.nextOfKinPhone)) {
      setShowKycGate(true);
    } else {
      router.push('/(booking)/checkout');
    }
  };

  const header = (
    <View style={styles.header}>
      <IconButton 
        icon="chevron-down" 
        onPress={() => router.back()} 
        variant="ghost" 
      />
      <View style={styles.headerTitles}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Select Seats</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>{layout.name}</Text>
      </View>
      <View style={styles.headerRight} />
    </View>
  );

  return (
    <>
      <ScreenContainer padded={false} header={header}>
        <View style={styles.container}>
          <SeatLegend />
          <SeatMap 
            layout={layout} 
            selectedSeats={selectedSeats} 
            onToggleSeat={toggleSeat} 
          />
          <SeatSelectionFooter 
            selectedSeats={selectedSeats} 
            totalFare={totalFare} 
            onContinue={handleContinue} 
          />
        </View>
      </ScreenContainer>
      <KycGateSheet 
        visible={showKycGate} 
        onClose={() => setShowKycGate(false)} 
        user={user} 
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitles: {
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  headerRight: {
    width: 44, // Match IconButton width to keep title centered
  },
});
