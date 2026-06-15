import { Button } from '@/shared/components/Button';
import { GlassCard } from '@/shared/components/GlassCard';
import { StyleSheet, View } from 'react-native';
import { DatePickerRow } from './DatePickerRow';
import { FareTypeSelector } from './FareTypeSelector';
import { LocationSelector } from './LocationSelector';
import { PassengerClassRow } from './PassengerClassRow';

import { useRouter } from 'expo-router';

export function BookingWidget() {
  const router = useRouter();
  
  return (
    <View style={styles.container}>
      <GlassCard intensity={80} style={styles.card} borderRadius={32}>
        <LocationSelector />

        <View style={styles.detailsContainer}>
          <DatePickerRow />
          <PassengerClassRow />
          <FareTypeSelector />
          <Button label="Search Bus" onPress={() => router.push('/(booking)/seat-selection')} />
        </View>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  card: {
    padding: 8,
  },
  detailsContainer: {
    padding: 16,
    paddingTop: 24,
  },
});
