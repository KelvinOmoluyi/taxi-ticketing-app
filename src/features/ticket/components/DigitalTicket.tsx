import React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/design-system/theme';
import type { TripRecord } from '@/features/trips/types/trip.types';
import { formatCurrency } from '@/shared/utils/currency';

interface DigitalTicketProps {
  trip: TripRecord;
}

export function DigitalTicket({ trip }: DigitalTicketProps) {
  const { theme } = useTheme();

  return (
    <ScrollView 
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.ticketContainer, { backgroundColor: theme.colors.surfaceElevated }]}>
        
        {/* Ticket Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
          <View style={styles.headerTop}>
            <Text style={[styles.brandText, { fontFamily: theme.typography.headlineSmall.fontFamily }]}>
              BusGo
            </Text>
            <Text style={[styles.pnrText, { fontFamily: theme.typography.labelLarge.fontFamily }]}>
              PNR: {trip.pnr}
            </Text>
          </View>
        </View>

        {/* Top Cutouts */}
        <View style={styles.cutoutRow}>
          <View style={[styles.cutout, styles.cutoutLeft, { backgroundColor: theme.colors.background }]} />
          <View style={[styles.dashedLine, { borderColor: theme.colors.border }]} />
          <View style={[styles.cutout, styles.cutoutRight, { backgroundColor: theme.colors.background }]} />
        </View>

        {/* Route Details */}
        <View style={styles.routeSection}>
          <View style={styles.routeRow}>
            <View style={styles.cityCol}>
              <Text style={[styles.cityLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelMedium.fontFamily }]}>From</Text>
              <Text style={[styles.cityCode, { color: theme.colors.textPrimary, fontFamily: theme.typography.headlineLarge.fontFamily }]}>{trip.origin.code}</Text>
              <Text style={[styles.cityName, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>{trip.origin.city}</Text>
              <Text style={[styles.timeText, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>{trip.origin.time}</Text>
              <Text style={[styles.dateText, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelSmall.fontFamily }]}>{trip.origin.date}</Text>
            </View>

            <View style={styles.centerIcon}>
              <Ionicons name="bus" size={32} color={theme.colors.primary} />
              <Text style={[styles.durationText, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelSmall.fontFamily }]}>{trip.duration}</Text>
            </View>

            <View style={[styles.cityCol, { alignItems: 'flex-end' }]}>
              <Text style={[styles.cityLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelMedium.fontFamily }]}>To</Text>
              <Text style={[styles.cityCode, { color: theme.colors.textPrimary, fontFamily: theme.typography.headlineLarge.fontFamily }]}>{trip.destination.code}</Text>
              <Text style={[styles.cityName, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>{trip.destination.city}</Text>
              <Text style={[styles.timeText, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>{trip.destination.time}</Text>
              <Text style={[styles.dateText, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelSmall.fontFamily }]}>{trip.destination.date}</Text>
            </View>
          </View>
        </View>

        {/* Middle Cutouts */}
        <View style={styles.cutoutRow}>
          <View style={[styles.cutout, styles.cutoutLeft, { backgroundColor: theme.colors.background }]} />
          <View style={[styles.dashedLine, { borderColor: theme.colors.border }]} />
          <View style={[styles.cutout, styles.cutoutRight, { backgroundColor: theme.colors.background }]} />
        </View>

        {/* Passenger & Seat Details */}
        <View style={styles.detailsSection}>
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelMedium.fontFamily }]}>Passenger</Text>
              <Text style={[styles.detailValue, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]} numberOfLines={1}>
                {trip.passenger.fullName}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelMedium.fontFamily }]}>Seat</Text>
              <Text style={[styles.detailValue, { color: theme.colors.primary, fontFamily: theme.typography.titleLarge.fontFamily }]}>
                {trip.ticketDetails.seatNumber}
              </Text>
            </View>
          </View>
          
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelMedium.fontFamily }]}>Class</Text>
              <Text style={[styles.detailValue, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>
                {trip.ticketDetails.class}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelMedium.fontFamily }]}>Terminal/Gate</Text>
              <Text style={[styles.detailValue, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>
                T{trip.ticketDetails.terminal} • Gate {trip.ticketDetails.gate}
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Cutouts */}
        <View style={styles.cutoutRow}>
          <View style={[styles.cutout, styles.cutoutLeft, { backgroundColor: theme.colors.background }]} />
          <View style={[styles.dashedLine, { borderColor: theme.colors.border }]} />
          <View style={[styles.cutout, styles.cutoutRight, { backgroundColor: theme.colors.background }]} />
        </View>

        {/* QR Code Section */}
        <View style={styles.qrSection}>
          <Text style={[styles.scanText, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
            Scan this QR code at the terminal
          </Text>
          
          <View style={[styles.qrWrapper, { backgroundColor: '#FFFFFF' }]}>
            <QRCode
              value={trip.pnr}
              size={180}
              color="#000000"
              backgroundColor="#FFFFFF"
            />
          </View>
          
          <Text style={[styles.fareText, { color: theme.colors.textPrimary, fontFamily: theme.typography.labelLarge.fontFamily }]}>
            Paid: {formatCurrency(trip.farePaid)}
          </Text>
        </View>
        
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: 24,
    paddingBottom: 48,
  },
  ticketContainer: {
    borderRadius: 24,
    overflow: 'hidden',
    boxShadow: '0px 16px 48px rgba(0, 0, 0, 0.1)',
  },
  header: {
    padding: 24,
    paddingBottom: 32,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 1,
  },
  pnrText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  cutoutRow: {
    height: 1, // The actual height is driven by the cutouts, but we need a row container
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    zIndex: 10,
    marginTop: -16, // pull it up into the previous section slightly
  },
  dashedLine: {
    flex: 1,
    height: 1,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 1,
    marginHorizontal: 16,
  },
  cutout: {
    width: 32,
    height: 32,
    borderRadius: 16,
    position: 'absolute',
    top: -16,
  },
  cutoutLeft: {
    left: -16,
  },
  cutoutRight: {
    right: -16,
  },
  routeSection: {
    padding: 32,
    paddingTop: 40, // accommodate the cutout
  },
  routeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cityCol: {
    flex: 1,
  },
  cityLabel: {
    fontSize: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cityCode: {
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 4,
  },
  cityName: {
    fontSize: 14,
    marginBottom: 16,
  },
  timeText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 12,
  },
  centerIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  durationText: {
    fontSize: 12,
    marginTop: 8,
    fontWeight: '600',
  },
  detailsSection: {
    padding: 32,
    paddingTop: 40,
    gap: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  qrSection: {
    padding: 32,
    paddingTop: 40,
    alignItems: 'center',
  },
  scanText: {
    fontSize: 14,
    marginBottom: 24,
  },
  qrWrapper: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
    boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.08)',
  },
  fareText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
