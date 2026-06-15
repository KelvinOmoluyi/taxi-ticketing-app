import { View, StyleSheet } from 'react-native';
import { GlassCard } from '@/shared/components/GlassCard';
import { Button } from '@/shared/components/Button';
import { LocationSelector } from './LocationSelector';
import { DatePickerRow } from './DatePickerRow';
import { PassengerClassRow } from './PassengerClassRow';
import { FareTypeSelector } from './FareTypeSelector';

export function BookingWidget() {
  return (
    <View style={styles.container}>
      <GlassCard intensity={80} style={styles.card}>
        <LocationSelector />
        
        <View style={styles.detailsContainer}>
          <DatePickerRow />
          <PassengerClassRow />
          <FareTypeSelector />
          <Button label="Search Bus" onPress={() => {}} />
        </View>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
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
