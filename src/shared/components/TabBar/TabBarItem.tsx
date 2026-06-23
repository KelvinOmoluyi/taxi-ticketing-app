import React from 'react';
import { StyleSheet, Pressable, View } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  withSpring, 
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import Feather from '@expo/vector-icons/Feather';

import { useTheme } from '@/design-system/theme';
import type { TabBarItemProps } from './TabBar.types';

export function TabBarItem({ isFocused, onPress, onLongPress, iconName, label }: TabBarItemProps) {
  const { theme, isDark } = useTheme();

  // Animation configurations
  const springConfig = { damping: 15, stiffness: 120 };
  const timingConfig = { duration: 250 };

  const containerStyle = useAnimatedStyle(() => {
    return {
      // Expand width when focused, shrink to circle when unfocused
      width: withSpring(isFocused ? 110 : 56, springConfig),
      // Active background color (lime green or primary accent) vs inactive transparent/subtle background
      backgroundColor: withTiming(
        isFocused ? '#B3FF00' : (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'),
        timingConfig
      ),
      borderRadius: 28,
    };
  });

  const iconStyle = useAnimatedStyle(() => {
    return {
      color: withTiming(
        isFocused ? '#000000' : theme.colors.textSecondary,
        timingConfig
      ),
    };
  });

  const labelStyle = useAnimatedStyle(() => {
    return {
      opacity: withTiming(isFocused ? 1 : 0, timingConfig),
      transform: [
        { scale: withSpring(isFocused ? 1 : 0.5, springConfig) },
        { translateX: withSpring(isFocused ? 0 : -10, springConfig) }
      ],
      // Hide the text completely from layout when not focused to prevent overflow
      display: isFocused ? 'flex' : 'none',
      color: '#000000',
    };
  });

  // Default to a home icon if the requested icon isn't valid for Feather
  const validIconName = iconName as keyof typeof Feather.glyphMap;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.pressable}
    >
      <Animated.View style={[styles.container, containerStyle]}>
        {/* We use an Animated.Text for the icon to apply animated colors */}
        <Animated.Text style={[styles.icon, iconStyle]}>
          <Feather name={validIconName} size={20} />
        </Animated.Text>
        
        {isFocused && (
          <Animated.Text 
            style={[
              styles.label, 
              { fontFamily: theme.typography.labelLarge.fontFamily },
              labelStyle
            ]}
            numberOfLines={1}
          >
            {label}
          </Animated.Text>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    paddingHorizontal: 16,
  },
  icon: {
    // The icon acts as text, so its color is inherited or applied directly
  },
  label: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '700',
  },
});
