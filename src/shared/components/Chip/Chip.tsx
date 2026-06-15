import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import { useTheme } from '@/design-system/theme';
import { usePressAnimation } from '@/shared/animations/micro';
import type { ChipProps } from './Chip.types';

export function Chip({
  label,
  selected = false,
  onPress,
  leftIcon,
  style,
}: ChipProps) {
  const { theme } = useTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  return (
    <Animated.View style={[animatedStyle, style]}>
      <Pressable
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={handlePress}
        disabled={!onPress}
      >
        <View
          style={[
            styles.container,
            {
              backgroundColor: selected ? theme.colors.accent : theme.colors.surfaceElevated,
              borderColor: selected ? theme.colors.accent : theme.colors.border,
              borderRadius: theme.radii.full,
            },
          ]}
        >
          {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}
          <Text
            style={[
              styles.label,
              {
                color: selected ? theme.colors.textInverse : theme.colors.textPrimary,
                fontFamily: theme.typography.labelMedium.fontFamily,
              },
            ]}
          >
            {label}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
  },
  iconContainer: {
    marginRight: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
});
