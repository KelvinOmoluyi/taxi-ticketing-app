import { View, Text, StyleSheet, Pressable } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useTheme } from '@/design-system/theme';

export function PassengerClassRow() {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.block}>
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Class</Text>
        <Pressable style={[styles.pill, { backgroundColor: 'rgba(255, 255, 255, 0.03)', borderColor: theme.colors.borderSubtle }]}>
          <Feather name="star" size={16} color={theme.colors.success} />
          <Text style={[styles.valueText, { color: theme.colors.textPrimary }]}>Business</Text>
        </Pressable>
      </View>

      <View style={styles.block}>
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Traveler</Text>
        <Pressable style={[styles.pill, { backgroundColor: 'rgba(255, 255, 255, 0.03)', borderColor: theme.colors.borderSubtle }]}>
          <Feather name="user" size={16} color={theme.colors.textSecondary} />
          <Text style={[styles.valueText, { color: theme.colors.textPrimary }]}>02</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  block: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    marginBottom: 8,
    paddingLeft: 4,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
  },
  valueText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
