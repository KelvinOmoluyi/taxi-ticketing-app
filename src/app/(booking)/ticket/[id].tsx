import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/design-system/theme';
import { useAppSelector } from '@/shared/stores/hooks';
import { DigitalTicket } from '@/features/ticket/components/DigitalTicket';

export default function TicketScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useTheme();
  const router = useRouter();

  // Find the trip by id in the Redux store
  const trip = useAppSelector(state => state.trips.records.find(t => t.id === id));

  if (!trip) {
    return (
      <View style={[styles.errorContainer, { backgroundColor: theme.colors.background }]}>
        <Stack.Screen options={{ title: 'Ticket Not Found' }} />
        <Ionicons name="warning-outline" size={64} color={theme.colors.error} />
        <Text style={[styles.errorText, { color: theme.colors.textPrimary, fontFamily: theme.typography.titleMedium.fontFamily }]}>
          Ticket not found or has been removed.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Stack.Screen 
        options={{ 
          title: 'E-Ticket',
          headerBackTitle: 'Back',
          headerShown: true,
        }} 
      />
      <DigitalTicket trip={trip} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    marginTop: 16,
    textAlign: 'center',
  },
});
