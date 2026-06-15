import React from 'react';
import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/design-system/theme';

export interface DividerProps {
  /**
   * The direction of the divider.
   * @default 'horizontal'
   */
  direction?: 'horizontal' | 'vertical';
  /**
   * Optional custom color. Defaults to theme.colors.border.
   */
  color?: string;
  /**
   * Optional spacing (margin) around the divider.
   * If horizontal, applies to marginVertical.
   * If vertical, applies to marginHorizontal.
   * Defaults to 0.
   */
  spacing?: number;
  style?: StyleProp<ViewStyle>;
}

export function Divider({
  direction = 'horizontal',
  color,
  spacing = 0,
  style,
}: DividerProps) {
  const { theme } = useTheme();

  const isHorizontal = direction === 'horizontal';

  const dividerStyle = [
    {
      backgroundColor: color ?? theme.colors.border,
      width: isHorizontal ? '100%' : StyleSheet.hairlineWidth,
      height: isHorizontal ? StyleSheet.hairlineWidth : '100%',
      marginVertical: isHorizontal ? spacing : 0,
      marginHorizontal: isHorizontal ? 0 : spacing,
    },
    style,
  ];

  return <View style={dividerStyle} />;
}
