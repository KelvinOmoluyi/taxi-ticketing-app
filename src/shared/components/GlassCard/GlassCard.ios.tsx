import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GlassView } from 'expo-glass-effect';

import { useTheme } from '@/design-system/theme';
import type { GlassCardProps } from './GlassCard.types';

export function GlassCard({
  children,
  intensity = 50,
  style,
  tint = 'default',
  borderRadius,
}: GlassCardProps) {
  const { mode, theme } = useTheme();

  // Choose the tint based on theme if not overridden
  const activeTint = tint === 'default' ? mode : tint;
  const radius = borderRadius ?? theme.radii.lg;

  return (
    <GlassView
      intensity={intensity}
      tint={activeTint}
      style={[
        styles.container,
        { borderRadius: radius },
        style,
      ]}
    >
      <View style={styles.content}>
        {children}
      </View>
    </GlassView>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  content: {
    // flex: 1 removed to allow content to dictate height when not constrained
  },
});
