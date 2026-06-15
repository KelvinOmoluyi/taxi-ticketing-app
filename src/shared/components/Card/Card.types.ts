import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface CardProps {
  children: ReactNode;
  /**
   * The visual variant of the card.
   * - 'default': Surface color without elevation.
   * - 'elevated': Surface color with shadow/elevation.
   * - 'outlined': Transparent with border.
   * @default 'default'
   */
  variant?: 'default' | 'elevated' | 'outlined';
  style?: StyleProp<ViewStyle>;
  /**
   * Optional press handler. If provided, the card will be interactive
   * and play a micro-interaction scale animation on press.
   */
  onPress?: () => void;
  /**
   * Optional custom padding. Defaults to theme.spacing.md.
   */
  padding?: number;
}
