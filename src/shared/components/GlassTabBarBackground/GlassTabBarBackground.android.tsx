import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/design-system/theme';

export function GlassTabBarBackground() {
  const { mode } = useTheme();

  const backgroundColor = mode === 'dark' 
    ? 'rgba(18, 18, 18, 0.7)' 
    : 'rgba(255, 255, 255, 0.7)';
    
  const borderTopColor = mode === 'dark'
    ? 'rgba(255, 255, 255, 0.1)'
    : 'rgba(0, 0, 0, 0.1)';

  return (
    <View style={StyleSheet.absoluteFill}>
      <BlurView
        intensity={60}
        tint={mode}
        experimentalBlurMethod="dimezisBlurView"
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor,
            borderTopColor,
            borderTopWidth: StyleSheet.hairlineWidth,
          },
        ]}
      />
    </View>
  );
}
