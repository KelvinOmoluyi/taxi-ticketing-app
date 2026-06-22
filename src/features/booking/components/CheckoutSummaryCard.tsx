import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/design-system/theme';
import { GlassCard } from '@/shared/components/GlassCard';
import { Divider } from '@/shared/components/Divider';
import type { SeatModel } from '../../seat-selection/types';
import type { User } from '@/features/auth/types/auth.types';

interface CheckoutSummaryCardProps {
  seats: SeatModel[];
  totalFare: number;
  discountAmount: number;
  user: User | null;
  onEditPassenger: () => void;
}

export function CheckoutSummaryCard({
  seats,
  totalFare,
  discountAmount,
  user,
  onEditPassenger,
}: CheckoutSummaryCardProps) {
  const { theme } = useTheme();

  const taxes = totalFare * 0.05; // 5% service fee
  const finalTotal = Math.max(0, totalFare + taxes - discountAmount);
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
        <View style={styles.headerRow}>
          <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelLarge.fontFamily }]}>
            PRIMARY PASSENGER
          </Text>
          <Pressable onPress={onEditPassenger} style={styles.editBtn}>
            <Text style={[styles.editBtnText, { color: theme.colors.accent, fontFamily: theme.typography.labelMedium.fontFamily }]}>
              Edit
            </Text>
          </Pressable>
        </View>
        {user ? (
          <>
            <Text style={[styles.value, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyLarge.fontFamily }]}>
              {user.fullName}
            </Text>
            <Text style={[styles.subValue, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
              {user.email} | {user.phone}
            </Text>
            {user.nin && (
              <View style={styles.rowInline}>
                <Ionicons name="shield-checkmark" size={16} color={theme.colors.success} />
                <Text style={[styles.subValue, { color: theme.colors.success, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
                  NIN Linked: {user.nin.substring(0, 4)}*******
                </Text>
              </View>
            )}
          </>
        ) : (
          <Text style={{ color: theme.colors.error }}>No user profile found.</Text>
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
            Service Fee (5%)
          </Text>
          <Text style={[styles.priceValue, { color: theme.colors.textPrimary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
            ₦{taxes.toLocaleString()}
          </Text>
        </View>
        {discountAmount > 0 && (
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: theme.colors.success, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
              Discount
            </Text>
            <Text style={[styles.priceValue, { color: theme.colors.success, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
              -₦{discountAmount.toLocaleString()}
            </Text>
          </View>
        )}
        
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  editBtn: {
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  editBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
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
