import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import Feather from '@expo/vector-icons/Feather';
import { useTheme } from '@/design-system/theme';

export function LocationSelector() {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: 'rgba(0, 0, 0, 0.15)' }]}>
      <View style={styles.locationBox}>
        <View style={styles.imageContainer}>
          <Image
            source="https://images.unsplash.com/photo-1513635269975-59693e0cd1ce?w=200&h=200&fit=crop"
            style={styles.cityImage}
            contentFit="cover"
          />
          <View style={[styles.markerBadge, { backgroundColor: theme.colors.surfaceElevated }]}>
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
          <View style={[styles.markerBadge, { backgroundColor: theme.colors.surfaceElevated }]}>
            <Feather name="map-pin" size={12} color={theme.colors.primary} />
          </View>
        </View>
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>To</Text>
        <Text style={[styles.cityName, { color: theme.colors.textPrimary }]}>Khulna City KBS</Text>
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
    width: 80,
    height: 80,
    borderRadius: 40,
    opacity: 0.9,
  },
  markerBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
  },
  label: {
    fontSize: 13,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cityName: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  swapButton: {
    padding: 12,
    marginTop: -40, // Move it up slightly to align between images
  },
});
