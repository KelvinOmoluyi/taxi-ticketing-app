import type { StyleProp, ViewStyle } from 'react-native';
import type { Ionicons } from '@expo/vector-icons';

export type IconButtonVariant = 'default' | 'ghost' | 'filled';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps {
  readonly icon: keyof typeof Ionicons.glyphMap;
  readonly variant?: IconButtonVariant;
  readonly size?: IconButtonSize;
  readonly color?: string;
  readonly onPress?: () => void;
  readonly disabled?: boolean;
  readonly style?: StyleProp<ViewStyle>;
}
