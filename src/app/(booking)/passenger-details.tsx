import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/design-system/theme';
import { ScreenContainer } from '@/shared/components/ScreenContainer';
import { IconButton } from '@/shared/components/IconButton';
import { PassengerForm } from '@/features/booking/components/PassengerForm';
import { useAppDispatch, useAppSelector } from '@/shared/stores/hooks';
import { setPassengerDetails, type PassengerDetails } from '@/features/booking/stores/bookingSlice';

export default function PassengerDetailsScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const passengerDetails = useAppSelector((state) => state.booking.passengerDetails);

  const handleSubmit = (data: PassengerDetails) => {
    dispatch(setPassengerDetails(data));
    router.push('/(booking)/checkout');
  };

  const header = (
    <View style={styles.header}>
      <IconButton 
        icon="arrow-left" 
        onPress={() => router.back()} 
        variant="ghost" 
      />
      <View style={styles.headerTitles}>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Primary Passenger</Text>
      </View>
      <View style={styles.headerRight} />
    </View>
  );

  return (
    <ScreenContainer padded={false} header={header} scrollable={true}>
      <View style={styles.container}>
        <Text style={[styles.description, { color: theme.colors.textSecondary, fontFamily: theme.typography.bodyMedium.fontFamily }]}>
          Please enter the details for the primary contact. This information will be used for your e-ticket and in case of emergencies.
        </Text>
        
        <PassengerForm 
          initialValues={passengerDetails || undefined}
          onSubmit={handleSubmit} 
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 8,
    gap: 24,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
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
  headerRight: {
    width: 44,
  },
});
