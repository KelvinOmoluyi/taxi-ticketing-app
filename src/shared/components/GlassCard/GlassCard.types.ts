import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface GlassCardProps {
  children: ReactNode;
  /**
   * The intensity of the blur/glass effect.
   * @default 50
   */
  intensity?: number;
  style?: StyleProp<ViewStyle>;
  /**
   * Color tint for the glass effect.
   * If 'default', it will use the current theme mode (light/dark).
   * @default 'default'
   */
  tint?: 'light' | 'dark' | 'default';
  /**
   * Border radius for the card.
   * Defaults to theme.radii.lg
   */
  borderRadius?: number;
}
