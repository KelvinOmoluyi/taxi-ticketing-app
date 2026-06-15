import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GlassView } from 'expo-glass-effect';
import { useTheme } from '@/design-system/theme';

export function GlassTabBarBackground() {
  const { mode } = useTheme();

  return (
    <GlassView
      intensity={80}
      tint={mode}
      style={StyleSheet.absoluteFill}
    >
      <View style={[styles.border, { borderTopColor: mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }]} />
    </GlassView>
  );
}

const styles = StyleSheet.create({
  border: {
    ...StyleSheet.absoluteFillObject,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
