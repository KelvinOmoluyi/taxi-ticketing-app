import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useTheme } from '@/design-system/theme';
import { usePressAnimation } from '@/shared/animations/micro';
import type { IconButtonProps } from './IconButton.types';

const SIZE_MAP = {
  sm: 32,
  md: 40,
  lg: 48,
};

const ICON_SIZE_MAP = {
  sm: 18,
  md: 24,
  lg: 28,
};

export function IconButton({
  icon,
  variant = 'default',
  size = 'md',
  color,
  onPress,
  disabled = false,
  style,
}: IconButtonProps) {
  const { theme } = useTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation();
  
  const dimension = SIZE_MAP[size];

  const handlePress = () => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  const getBackgroundColor = () => {
    if (variant === 'filled') return theme.colors.surfaceElevated;
    if (variant === 'default') return theme.colors.transparent;
    return theme.colors.transparent; // Ghost
  };

  return (
    <Animated.View style={[animatedStyle, style]}>
      <Pressable
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={handlePress}
        disabled={disabled}
      >
        <View
          style={[
            styles.container,
            {
              width: dimension,
              height: dimension,
              borderRadius: dimension / 2,
              backgroundColor: getBackgroundColor(),
              borderWidth: variant === 'default' ? 1 : 0,
              borderColor: theme.colors.border,
              opacity: disabled ? 0.5 : 1,
            },
          ]}
        >
          <Ionicons
            name={icon}
            size={ICON_SIZE_MAP[size]}
            color={color ?? theme.colors.textPrimary}
          />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
