import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/design-system/theme';
import { GlassCard } from '@/shared/components/GlassCard';
import { Divider } from '@/shared/components/Divider';
import type { SeatModel } from '../../seat-selection/types';
import type { PassengerDetails } from '../stores/bookingSlice';

interface CheckoutSummaryCardProps {
  seats: SeatModel[];
  totalFare: number;
  passenger: PassengerDetails;
}

export function CheckoutSummaryCard({ seats, totalFare, passenger }: CheckoutSummaryCardProps) {
  const { theme } = useTheme();

  const taxes = totalFare * 0.05; // 5% tax for example
  const finalTotal = totalFare + taxes;
  const seatIds = seats.map(s => s.id.replace('seat-', '')).join(', ');

  return (
    <GlassCard tint="default" intensity={40} style={styles.card}>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelLarge.fontFamily }]}>
          TRIP DETAILS
        </Text>
        <View style={styles.row}>
          <Ionicons name="bus-outline" size={20} color={theme.colors.textPrimary} />
          <Text style={[styles.value, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
            Primero BRT Standard
          </Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="location-outline" size={20} color={theme.colors.textPrimary} />
          <Text style={[styles.value, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
            Lagos Island → Ikeja
          </Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="time-outline" size={20} color={theme.colors.textPrimary} />
          <Text style={[styles.value, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
            Today, 4:30 PM
          </Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="apps-outline" size={20} color={theme.colors.textPrimary} />
          <Text style={[styles.value, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
            Seats: {seatIds} ({seats.length})
          </Text>
        </View>
      </View>

      <Divider style={styles.divider} />

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelLarge.fontFamily }]}>
          PRIMARY PASSENGER
        </Text>
        <Text style={[styles.value, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
          {passenger.fullName}
        </Text>
        <Text style={[styles.subValue, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
          {passenger.email} | {passenger.phone}
        </Text>
        {passenger.nin && (
          <Text style={[styles.subValue, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
            NIN Linked: {passenger.nin}
          </Text>
        )}
      </View>

      <Divider style={styles.divider} />

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelLarge.fontFamily }]}>
          PAYMENT SUMMARY
        </Text>
        <View style={styles.priceRow}>
          <Text style={[styles.priceLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
            Base Fare
          </Text>
          <Text style={[styles.priceValue, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
            ₦{totalFare.toLocaleString()}
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={[styles.priceLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
            Taxes & Fees (5%)
          </Text>
          <Text style={[styles.priceValue, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
            ₦{taxes.toLocaleString()}
          </Text>
        </View>
        
        <View style={[styles.totalRow, { borderTopColor: theme.colors.border }]}>
          <Text style={[styles.totalLabel, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>
            Total
          </Text>
          <Text style={[styles.totalValue, { color: theme.colors.accent, fontFamily: theme.typography.titleLarge.fontFamily }]}>
            ₦{finalTotal.toLocaleString()}
          </Text>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    width: '100%',
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
  },
  subValue: {
    fontSize: 14,
    marginTop: -4,
  },
  divider: {
    marginVertical: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  priceLabel: {
    fontSize: 14,
  },
  priceValue: {
    fontSize: 14,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '700',
  },
});
