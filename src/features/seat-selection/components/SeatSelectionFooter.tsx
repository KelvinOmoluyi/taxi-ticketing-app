import { BlurView } from 'expo-blur';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/design-system/theme';
import { Button } from '@/shared/components/Button';
import type { SeatModel } from '../types';

interface SeatSelectionFooterProps {
  selectedSeats: SeatModel[];
  totalFare: number;
  onContinue: () => void;
}

export function SeatSelectionFooter({ selectedSeats, totalFare, onContinue }: SeatSelectionFooterProps) {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();

  const count = selectedSeats.length;
  const hasSelection = count > 0;

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 24) }]}>
      <BlurView
        intensity={80}
        tint={isDark ? 'dark' : 'light'}
        experimentalBlurMethod="dimezisBlurView"
        style={StyleSheet.absoluteFill}
      />
      <View 
        style={[
          StyleSheet.absoluteFill, 
          { backgroundColor: isDark ? 'rgba(0,0,0,0.65)' : 'rgba(255,255,255,0.65)' }
        ]} 
      />
      {/* Top border line */}
      <View style={[styles.borderTop, { backgroundColor: theme.colors.border }]} />

      <View style={styles.content}>
        <View style={styles.infoCol}>
          <Text style={[styles.priceLabel, { color: theme.colors.textSecondary }]}>
            {hasSelection ? `${count} Seat${count > 1 ? 's' : ''} Selected` : 'No seat selected'}
          </Text>
          <Text style={[styles.priceValue, { color: theme.colors.textPrimary }]}>
            ₦{totalFare.toLocaleString()}
          </Text>
        </View>

        <View style={styles.buttonCol}>
          <Button
            label="Continue"
            onPress={onContinue}
            disabled={!hasSelection}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 20,
    paddingHorizontal: 24,
  },
  borderTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    opacity: 0.5,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoCol: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 13,
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  buttonCol: {
    minWidth: 140,
  },
});
