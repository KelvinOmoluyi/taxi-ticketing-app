import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';

import { useTheme } from '@/design-system/theme';

interface DotIndicatorProps {
  count: number;
  activeIndex: number;
}

export function DotIndicator({ count, activeIndex }: DotIndicatorProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => {
        const isActive = activeIndex === index;
        
        const animatedStyle = useAnimatedStyle(() => {
          return {
            width: withSpring(isActive ? 24 : 8),
            opacity: withSpring(isActive ? 1 : 0.4),
          };
        }, [isActive]);

        return (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              { backgroundColor: isActive ? theme.colors.accent : theme.colors.border },
              animatedStyle,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
});
