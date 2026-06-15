import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/design-system/theme';
import { ScreenContainer } from '@/shared/components/ScreenContainer';
import { BookingWidget } from '@/features/search/components/BookingWidget';
import Feather from '@expo/vector-icons/Feather';
import { Image } from 'expo-image';

export default function HomeScreen() {
  const { theme } = useTheme();

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Feather name="map-pin" size={16} color={theme.colors.textSecondary} />
          <Text style={[styles.headerLogo, { color: theme.colors.textPrimary }]}>BusGo</Text>
        </View>
        <View style={styles.headerRight}>
          <Feather name="bell" size={20} color={theme.colors.textPrimary} style={styles.headerIcon} />
          <Image
            source="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
            style={styles.avatar}
          />
        </View>
      </View>

      <View style={styles.heroContainer}>
        <Text style={[styles.heroTitle, { color: theme.colors.textPrimary }]}>
          Travel far, discover who you are.
        </Text>
        <Text style={[styles.heroSubtitle, { color: theme.colors.textSecondary }]}>
          It's about the stories you bring home
        </Text>
      </View>

      <BookingWidget />
      
      {/* Ensure there is enough padding at the bottom so content isn't hidden under the tab bar */}
      <View style={{ height: 100 }} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerLogo: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerIcon: {
    padding: 4,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  heroContainer: {
    paddingHorizontal: 20,
    marginTop: 32,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
  },
});
