import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/design-system/theme';
import type { BadgeProps } from './Badge.types';

export function Badge({
  label,
  variant = 'default',
  size = 'md',
  style,
}: BadgeProps) {
  const { theme } = useTheme();

  const getBackgroundColor = () => {
    switch (variant) {
      case 'success': return theme.colors.success;
      case 'warning': return theme.colors.warning;
      case 'error': return theme.colors.error;
      case 'info': return theme.colors.info;
      default: return theme.colors.surfaceElevated;
    }
  };

  const getTextColor = () => {
    if (variant === 'default') return theme.colors.textPrimary;
    return '#FFFFFF';
  };

  return (
    <View
      style={[
        styles.container,
        size === 'sm' ? styles.sm : styles.md,
        { backgroundColor: getBackgroundColor() },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          size === 'sm' ? { fontSize: 10 } : { fontSize: 12 },
          { color: getTextColor(), fontFamily: theme.typography.labelSmall.fontFamily },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  sm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  md: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
});
