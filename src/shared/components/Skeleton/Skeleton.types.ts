import type { StyleProp, ViewStyle } from 'react-native';

export interface SkeletonProps {
  readonly width?: number | string;
  readonly height?: number | string;
  readonly borderRadius?: number;
  readonly style?: StyleProp<ViewStyle>;
}
