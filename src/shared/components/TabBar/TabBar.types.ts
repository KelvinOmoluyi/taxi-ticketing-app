import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { StyleProp, ViewStyle } from 'react-native';

export interface CustomTabBarProps extends BottomTabBarProps {
  style?: StyleProp<ViewStyle>;
}

export interface TabBarItemProps {
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
  iconName: string;
  label: string;
}
