import { useCallback, useEffect } from 'react';

import {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { AnimatedStyleProp } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';

import { SpringPresets, TimingPresets } from '@/shared/animations/presets';

// ---------------------------------------------------------------------------
// usePressAnimation
// ---------------------------------------------------------------------------

interface PressAnimationResult {
  readonly animatedStyle: AnimatedStyleProp<ViewStyle>;
  readonly onPressIn: () => void;
  readonly onPressOut: () => void;
}

/**
 * Scales the element to 0.96 on press-in, springs back on press-out.
 *
 * ```tsx
 * const { animatedStyle, onPressIn, onPressOut } = usePressAnimation();
 * <Animated.View style={animatedStyle}>
 *   <Pressable onPressIn={onPressIn} onPressOut={onPressOut} />
 * </Animated.View>
 * ```
 */
export function usePressAnimation(scale = 0.96): PressAnimationResult {
  const pressed = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressed.value }],
  }));

  const onPressIn = useCallback((): void => {
    pressed.value = withSpring(scale, SpringPresets.snappy);
  }, [pressed, scale]);

  const onPressOut = useCallback((): void => {
    pressed.value = withSpring(1, SpringPresets.bouncy);
  }, [pressed]);

  return { animatedStyle, onPressIn, onPressOut };
}

// ---------------------------------------------------------------------------
// useFadeIn
// ---------------------------------------------------------------------------

/**
 * Fades opacity from 0 → 1 on mount.
 */
export function useFadeIn(delay = 0): AnimatedStyleProp<ViewStyle> {
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, TimingPresets.normal));
  }, [delay, opacity]);

  return useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));
}

// ---------------------------------------------------------------------------
// useSlideUp
// ---------------------------------------------------------------------------

/**
 * Slides element upward by `distance` px while fading in.
 */
export function useSlideUp(delay = 0, distance = 20): AnimatedStyleProp<ViewStyle> {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(distance);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, TimingPresets.normal));
    translateY.value = withDelay(delay, withSpring(0, SpringPresets.gentle));
  }, [delay, distance, opacity, translateY]);

  return useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));
}

// ---------------------------------------------------------------------------
// useSlideIn
// ---------------------------------------------------------------------------

type SlideDirection = 'left' | 'right' | 'up' | 'down';

/**
 * Slides element from the given direction while fading in.
 */
export function useSlideIn(
  direction: SlideDirection,
  delay = 0,
  distance = 30,
): AnimatedStyleProp<ViewStyle> {
  const opacity = useSharedValue(0);
  const translate = useSharedValue(
    direction === 'left' || direction === 'up' ? -distance : distance,
  );

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, TimingPresets.normal));
    translate.value = withDelay(delay, withSpring(0, SpringPresets.gentle));
  }, [delay, direction, distance, opacity, translate]);

  const isHorizontal = direction === 'left' || direction === 'right';

  return useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: isHorizontal
      ? [{ translateX: translate.value }]
      : [{ translateY: translate.value }],
  }));
}

// ---------------------------------------------------------------------------
// useScaleIn
// ---------------------------------------------------------------------------

/**
 * Scales from 0 → 1 with a spring, optionally delayed.
 */
export function useScaleIn(delay = 0): AnimatedStyleProp<ViewStyle> {
  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withDelay(delay, withSpring(1, SpringPresets.bouncy));
  }, [delay, scale]);

  return useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
}

// ---------------------------------------------------------------------------
// usePulse
// ---------------------------------------------------------------------------

/**
 * Continuous pulsing between opacity 0.3 ↔ 1 for loading / skeleton states.
 */
export function usePulse(minOpacity = 0.3): AnimatedStyleProp<ViewStyle> {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(minOpacity, { duration: 800 }),
        withTiming(1, { duration: 800 }),
      ),
      -1, // infinite
      false,
    );

    return () => {
      cancelAnimation(opacity);
    };
  }, [minOpacity, opacity]);

  return useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));
}

// ---------------------------------------------------------------------------
// useShake
// ---------------------------------------------------------------------------

interface ShakeResult {
  readonly animatedStyle: AnimatedStyleProp<ViewStyle>;
  readonly triggerShake: () => void;
}

/**
 * Horizontal shake animation for error states.
 *
 * Call `triggerShake()` imperatively to play.
 */
export function useShake(intensity = 8): ShakeResult {
  const translateX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const triggerShake = useCallback((): void => {
    translateX.value = withSequence(
      withTiming(intensity, { duration: 50 }),
      withTiming(-intensity, { duration: 50 }),
      withTiming(intensity * 0.6, { duration: 50 }),
      withTiming(-intensity * 0.6, { duration: 50 }),
      withTiming(intensity * 0.3, { duration: 50 }),
      withSpring(0, SpringPresets.stiff),
    );
  }, [intensity, translateX]);

  return { animatedStyle, triggerShake };
}
