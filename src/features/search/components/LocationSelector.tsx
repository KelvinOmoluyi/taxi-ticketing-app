import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import Feather from '@expo/vector-icons/Feather';
import { useTheme } from '@/design-system/theme';

export function LocationSelector() {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surfaceElevated }]}>
      <View style={styles.locationBox}>
        <View style={styles.imageContainer}>
          <Image
            source="https://images.unsplash.com/photo-1542640244-7e672d6cb466?w=200&h=200&fit=crop"
            style={styles.cityImage}
            contentFit="cover"
          />
          <View style={[styles.markerBadge, { backgroundColor: theme.colors.background }]}>
            <Feather name="map-pin" size={12} color={theme.colors.success} />
          </View>
        </View>
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>From</Text>
        <Text style={[styles.cityName, { color: theme.colors.textPrimary }]}>Dhaka MKH</Text>
      </View>

      <Pressable style={styles.swapButton}>
        <Feather name="refresh-cw" size={18} color={theme.colors.success} />
      </Pressable>

      <View style={styles.locationBox}>
        <View style={styles.imageContainer}>
          <Image
            source="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=200&h=200&fit=crop"
            style={styles.cityImage}
            contentFit="cover"
          />
          <View style={[styles.markerBadge, { backgroundColor: theme.colors.background }]}>
            <Feather name="map-pin" size={12} color={theme.colors.primary} />
          </View>
        </View>
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>To</Text>
        <Text style={[styles.cityName, { color: theme.colors.textPrimary }]}>khulna city KBS</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 24,
    borderRadius: 24,
    overflow: 'hidden',
  },
  locationBox: {
    alignItems: 'center',
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  cityImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    opacity: 0.8,
  },
  markerBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '600',
  },
  swapButton: {
    padding: 12,
  },
});
