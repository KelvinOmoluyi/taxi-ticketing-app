import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/design-system/theme';

export function SeatLegend() {
  const { theme, isDark } = useTheme();

  const availableColor = isDark ? theme.colors.surfaceElevated : theme.colors.surfaceElevated;
  const selectedColor = theme.colors.success;
  const bookedColor = isDark ? theme.colors.border : theme.colors.border;

  return (
    <View style={styles.container}>
      <View style={styles.item}>
        <View style={[styles.box, { backgroundColor: availableColor }]} />
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Available</Text>
      </View>
      <View style={styles.item}>
        <View style={[styles.box, { backgroundColor: selectedColor }]} />
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Selected</Text>
      </View>
      <View style={styles.item}>
        <View style={[styles.box, { backgroundColor: bookedColor, opacity: 0.5 }]} />
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Booked</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    paddingVertical: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  box: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
  label: {
    fontSize: 13,
  },
});
