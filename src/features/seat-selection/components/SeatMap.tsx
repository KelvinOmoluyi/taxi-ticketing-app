import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Seat } from './Seat';
import { useTheme } from '@/design-system/theme';
import type { BusLayout, SeatModel } from '../types';

interface SeatMapProps {
  layout: BusLayout;
  selectedSeats: SeatModel[];
  onToggleSeat: (seat: SeatModel) => void;
}

export function SeatMap({ layout, selectedSeats, onToggleSeat }: SeatMapProps) {
  const { theme } = useTheme();

  // Group seats by row
  const rows = useMemo(() => {
    const grouped = new Map<number, SeatModel[]>();
    layout.seats.forEach((seat) => {
      if (!grouped.has(seat.row)) {
        grouped.set(seat.row, []);
      }
      grouped.get(seat.row)!.push(seat);
    });

    // Convert map to array sorted by row number
    return Array.from(grouped.entries())
      .sort(([a], [b]) => a - b)
      .map(([_, seats]) => seats.sort((a, b) => a.column - b.column));
  }, [layout]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Front of bus indicator */}
      <View style={[styles.frontIndicator, { borderColor: theme.colors.borderSubtle }]} />
      
      <View style={styles.grid}>
        {rows.map((rowSeats, rowIndex) => (
          <View key={`row-${rowIndex}`} style={styles.row}>
            {rowSeats.map((seat) => {
              const isSelected = selectedSeats.some((s) => s.id === seat.id);
              return (
                <Seat
                  key={seat.id}
                  seat={seat}
                  isSelected={isSelected}
                  onPress={onToggleSeat}
                />
              );
            })}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: 24,
    alignItems: 'center',
    paddingBottom: 120, // Extra padding for the absolute footer
  },
  frontIndicator: {
    width: 200,
    height: 10,
    borderTopWidth: 4,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    marginBottom: 32,
    opacity: 0.5,
  },
  grid: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
});
