import { View, Text, StyleSheet, Pressable } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useTheme } from '@/design-system/theme';

export function DatePickerRow() {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.dateBlock}>
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Departure</Text>
        <Pressable style={[styles.datePill, { backgroundColor: 'rgba(255, 255, 255, 0.03)', borderColor: theme.colors.borderSubtle }]}>
          <Feather name="calendar" size={16} color={theme.colors.success} />
          <Text style={[styles.dateText, { color: theme.colors.textPrimary }]}>02 October 24</Text>
        </Pressable>
      </View>

      <View style={styles.dateBlock}>
        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Return</Text>
        <Pressable style={[styles.datePill, { backgroundColor: 'rgba(255, 255, 255, 0.03)', borderColor: theme.colors.borderSubtle }]}>
          <Feather name="calendar" size={16} color={theme.colors.success} />
          <Text style={[styles.dateText, { color: theme.colors.textPrimary }]}>02 October 24</Text>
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
  dateBlock: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    marginBottom: 8,
    paddingLeft: 4,
  },
  datePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
