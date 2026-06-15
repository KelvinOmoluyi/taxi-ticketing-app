import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface ScreenContainerProps {
  readonly children: ReactNode;
  readonly scrollable?: boolean;
  readonly padded?: boolean;
  readonly header?: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}
