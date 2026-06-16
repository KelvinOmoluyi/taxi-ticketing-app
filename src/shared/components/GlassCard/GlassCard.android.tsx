import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';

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

  const activeTint = tint === 'default' ? mode : tint;
  const radius = borderRadius ?? theme.radii.lg;
  
  const backgroundColor = activeTint === 'dark' 
    ? 'rgba(0, 0, 0, 0.15)' 
    : 'rgba(255, 255, 255, 0.3)';
    
  const borderColor = activeTint === 'dark'
    ? 'rgba(255, 255, 255, 0.1)'
    : 'rgba(255, 255, 255, 0.4)';

  return (
    <View style={[styles.container, { borderRadius: radius }, style]}>
      <BlurView
        intensity={intensity}
        tint={activeTint}
        experimentalBlurMethod="dimezisBlurView"
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor,
            borderColor,
            borderWidth: 1,
            borderRadius: radius,
          },
        ]}
      />
      <View style={styles.content}>
        {children}
      </View>
    </View>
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
