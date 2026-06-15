import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/design-system/theme';

export function FareTypeSelector() {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Pressable style={styles.option}>
        <View style={[styles.radio, { borderColor: theme.colors.success }]}>
          <View style={[styles.radioInner, { backgroundColor: theme.colors.success }]} />
        </View>
        <Text style={[styles.text, { color: theme.colors.textPrimary }]}>Regular Fare</Text>
      </Pressable>

      <Pressable style={styles.option}>
        <View style={[styles.radio, { borderColor: theme.colors.textSecondary }]} />
        <Text style={[styles.text, { color: theme.colors.textSecondary }]}>Student Fare</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    marginBottom: 24,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  text: {
    fontSize: 14,
  },
});
