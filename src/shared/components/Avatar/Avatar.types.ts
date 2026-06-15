import type { StyleProp, ViewStyle } from 'react-native';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  readonly uri?: string;
  readonly name?: string;
  readonly size?: AvatarSize;
  readonly style?: StyleProp<ViewStyle>;
}
