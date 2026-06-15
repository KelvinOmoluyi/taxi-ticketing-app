import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/design-system/theme';
import { ScreenContainer } from '@/shared/components/ScreenContainer';

export default function BookingsScreen() {
  const { theme } = useTheme();

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <Text style={[styles.text, { color: theme.colors.textPrimary }]}>Bookings Screen</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
