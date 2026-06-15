import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/design-system/theme';

// Fallback for web or if specific platform files aren't picked up
export function GlassTabBarBackground() {
  const { theme } = useTheme();

  return (
    <View 
      style={[
        StyleSheet.absoluteFill, 
        { 
          backgroundColor: theme.colors.surfaceElevated,
          borderTopColor: theme.colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
        }
      ]} 
    />
  );
}
