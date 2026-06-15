import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface ChipProps {
  readonly label: string;
  readonly selected?: boolean;
  readonly onPress?: () => void;
  readonly leftIcon?: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}
