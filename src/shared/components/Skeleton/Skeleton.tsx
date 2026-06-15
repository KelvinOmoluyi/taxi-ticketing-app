import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';
import { usePulse } from '@/shared/animations/micro';
import type { SkeletonProps } from './Skeleton.types';

export function Skeleton({
  width = '100%',
  height = 20,
  borderRadius,
  style,
}: SkeletonProps) {
  const { theme } = useTheme();
  const animatedStyle = usePulse(0.3); // Opacity pulse

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          width: width as any,
          height: height as any,
          backgroundColor: theme.colors.surfaceElevated,
          borderRadius: borderRadius ?? theme.radii.sm,
        },
        style,
      ]}
    />
  );
}
