import React, { useState } from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/design-system/theme';
import { ScreenContainer } from '@/shared/components/ScreenContainer';
import { useAppSelector } from '@/shared/stores/hooks';
import { TicketCardStack } from '@/features/trips/components/TicketCardStack';

export default function BookingsScreen() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const allTrips = useAppSelector((state) => state.trips.records);
  const displayedTrips = allTrips.filter(trip => {
    if (activeTab === 'upcoming') return trip.status === 'upcoming';
    return trip.status === 'completed' || trip.status === 'cancelled';
  });

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.textPrimary, fontFamily: theme.typography.headlineLarge.fontFamily }]}>
          My Trips
        </Text>
        
        {/* Segmented Control */}
        <View style={[styles.segmentedControl, { backgroundColor: theme.colors.surfaceElevated }]}>
          <Pressable 
            style={[styles.segment, activeTab === 'upcoming' && { backgroundColor: theme.colors.textPrimary }]}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text style={[
              styles.segmentText, 
              { color: activeTab === 'upcoming' ? theme.colors.background : theme.colors.textSecondary, fontFamily: theme.typography.labelLarge.fontFamily }
            ]}>
              Upcoming
            </Text>
          </Pressable>
          <Pressable 
            style={[styles.segment, activeTab === 'past' && { backgroundColor: theme.colors.textPrimary }]}
            onPress={() => setActiveTab('past')}
          >
            <Text style={[
              styles.segmentText, 
              { color: activeTab === 'past' ? theme.colors.background : theme.colors.textSecondary, fontFamily: theme.typography.labelLarge.fontFamily }
            ]}>
              Past Trips
            </Text>
          </Pressable>
        </View>
      </View>

      {displayedTrips.length === 0 ? (
        <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.emptyState}>
          <Ionicons name="ticket-outline" size={80} color={theme.colors.border} />
          <Text style={[styles.emptyTitle, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>
            No {activeTab} trips found
          </Text>
          <Text style={[styles.emptyText, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
            When you book a ticket, it will appear here.
          </Text>
        </Animated.View>
      ) : (
        <GestureHandlerRootView style={styles.stackArea}>
          <View style={styles.swipeHint}>
            <Ionicons name="chevron-up" size={16} color={theme.colors.textSecondary} />
            <Text style={[styles.hintText, { color: theme.colors.textSecondary, fontFamily: theme.typography.labelSmall.fontFamily }]}>
              Swipe cards up & down
            </Text>
            <Ionicons name="chevron-down" size={16} color={theme.colors.textSecondary} />
          </View>
          <TicketCardStack trips={displayedTrips} />
        </GestureHandlerRootView>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
  },
  segmentedControl: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '600',
  },
  stackArea: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 100, // Space for tab bar
  },
  swipeHint: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  hintText: {
    fontSize: 12,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
});
