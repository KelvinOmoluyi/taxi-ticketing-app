import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/design-system/theme';
import { Button } from '@/shared/components/Button';

interface StickyPayButtonProps {
  amount: number;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export function StickyPayButton({ amount, onPress, loading = false, disabled = false }: StickyPayButtonProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[
      styles.container,
      {
        backgroundColor: theme.colors.surfaceElevated,
        borderTopColor: theme.colors.border,
        paddingBottom: Math.max(insets.bottom, 16),
      }
    ]}>
      <Button
        variant="primary"
        loading={loading}
        disabled={disabled}
        onPress={onPress}
        style={styles.button}
        leftIcon={<Ionicons name="lock-closed" size={18} color={theme.colors.textInverse} />}
        label={`Pay ₦${amount.toLocaleString()}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    boxShadow: '0px -8px 24px rgba(0, 0, 0, 0.05)',
  },
  button: {
    width: '100%',
  },
});
