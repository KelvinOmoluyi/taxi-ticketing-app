import React, { useEffect } from 'react';
import { StyleSheet, Pressable, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolateColor,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import { useTheme } from '@/design-system/theme';
import { usePressAnimation } from '@/shared/animations/micro';
import type { SeatModel } from '../types';

interface SeatProps {
  seat: SeatModel;
  isSelected: boolean;
  onPress: (seat: SeatModel) => void;
}

export function Seat({ seat, isSelected, onPress }: SeatProps) {
  const { theme, isDark } = useTheme();
  const { animatedStyle: pressStyle, onPressIn, onPressOut } = usePressAnimation(0.92);

  // For animating the selection transition smoothly
  const progress = useSharedValue(isSelected ? 1 : 0);

  useEffect(() => {
    progress.value = withSpring(isSelected ? 1 : 0, {
      damping: 15,
      stiffness: 150,
      mass: 0.5,
    });
  }, [isSelected, progress]);

  const handlePress = () => {
    if (seat.status === 'booked' || seat.type === 'empty' || seat.type === 'driver') return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress(seat);
  };

  if (seat.type === 'empty') {
    return <View style={styles.container} />;
  }

  if (seat.type === 'driver') {
    return (
      <View style={[styles.container, styles.driver]}>
        <View style={[styles.seatBody, { backgroundColor: theme.colors.border }]} />
      </View>
    );
  }

  const isBooked = seat.status === 'booked';

  // Base colors
  const availableColor = isDark ? theme.colors.surfaceElevated : theme.colors.surfaceElevated;
  const selectedColor = theme.colors.success;
  const bookedColor = isDark ? theme.colors.border : theme.colors.border;

  const animatedColorStyle = useAnimatedStyle(() => {
    if (isBooked) return { backgroundColor: bookedColor };

    return {
      backgroundColor: interpolateColor(
        progress.value,
        [0, 1],
        [availableColor, selectedColor]
      ),
    };
  });

  return (
    <Animated.View style={[styles.container, pressStyle]}>
      <Pressable
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={handlePress}
        disabled={isBooked}
        style={styles.pressable}
      >
        <Animated.View style={[styles.seatBody, animatedColorStyle, isBooked && styles.bookedBody]}>
          <View style={[styles.headrest, { backgroundColor: isBooked ? theme.colors.borderSubtle : theme.colors.background, opacity: isBooked ? 0.3 : 0.6 }]} />
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressable: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  seatBody: {
    width: 38,
    height: 38,
    borderRadius: 8,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 4,
    // Add subtle shadow for depth
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
  },
  headrest: {
    width: 20,
    height: 6,
    borderRadius: 3,
  },
  bookedBody: {
    opacity: 0.5,
  },
  driver: {
    opacity: 0.3,
  },
});
