import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import { usePressAnimation } from '@/shared/animations/micro';
import type { CardProps } from './Card.types';

export function Card({
  children,
  variant = 'default',
  style,
  onPress,
  padding,
}: CardProps) {
  const { theme, isDark } = useTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation(0.98);

  const isElevated = variant === 'elevated';
  const isOutlined = variant === 'outlined';

  const containerStyle = [
    styles.base,
    {
      backgroundColor: isOutlined ? 'transparent' : theme.colors.surface,
      borderRadius: theme.radii.lg,
      borderColor: theme.colors.border,
      borderWidth: isOutlined ? 1 : 0,
      boxShadow: isElevated
        ? theme.shadows.md // Using md shadow directly
        : undefined,
    },
    style,
  ];

  const contentStyle = {
    padding: padding ?? theme.spacing.md,
  };

  if (onPress) {
    return (
      <Animated.View style={[containerStyle, animatedStyle]}>
        <Pressable
          onPress={onPress}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          style={contentStyle}
          accessibilityRole="button"
        >
          {children}
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <View style={containerStyle}>
      <View style={contentStyle}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
