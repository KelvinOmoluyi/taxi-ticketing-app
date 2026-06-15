import {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideInRight,
  SlideInUp,
  SlideOutDown,
} from 'react-native-reanimated';
import type { EntryAnimationsValues, ExitAnimationsValues } from 'react-native-reanimated';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** Default delay between each staggered item (ms). */
const DEFAULT_STAGGER_DELAY = 50;

/** Max stagger index — prevents excessively long delays for huge lists. */
const MAX_STAGGER_INDEX = 20;

// ---------------------------------------------------------------------------
// Staggered animations
// ---------------------------------------------------------------------------

/**
 * Fade in with a staggered delay based on item index.
 * Suitable for FlatList / FlashList `itemLayoutAnimation` or `entering` prop.
 *
 * ```tsx
 * <Animated.View entering={staggeredFadeIn(index)} />
 * ```
 */
export function staggeredFadeIn(index: number, baseDelay = DEFAULT_STAGGER_DELAY) {
  const clampedIndex = Math.min(index, MAX_STAGGER_INDEX);
  return FadeIn.delay(clampedIndex * baseDelay).duration(300);
}

/**
 * Slide up from below with a staggered delay.
 */
export function staggeredSlideUp(index: number, baseDelay = DEFAULT_STAGGER_DELAY) {
  const clampedIndex = Math.min(index, MAX_STAGGER_INDEX);
  return SlideInUp.delay(clampedIndex * baseDelay)
    .duration(400)
    .springify()
    .damping(18)
    .stiffness(150);
}

// ---------------------------------------------------------------------------
// Card animations
// ---------------------------------------------------------------------------

/**
 * Card entering: fade in + subtle scale from 0.95 → 1.
 */
export const cardEntering = FadeIn.duration(300).springify().damping(20).stiffness(180);

/**
 * Card exiting: fade out + subtle scale to 0.95.
 */
export const cardExiting = FadeOut.duration(200);

// ---------------------------------------------------------------------------
// Custom entering/exiting builders (for scale transforms)
// ---------------------------------------------------------------------------

/**
 * A custom entering animation that fades in while scaling from 0.95 → 1.
 * Used as a `entering` callback for `<Animated.View>`.
 */
export function cardEnteringCustom() {
  'worklet';
  return (values: EntryAnimationsValues) => {
    'worklet';
    return {
      initialValues: {
        opacity: 0,
        transform: [{ scale: 0.95 }],
      },
      animations: {
        opacity: 1,
        transform: [{ scale: 1 }],
      },
    };
  };
}

/**
 * A custom exiting animation that fades out while scaling to 0.95.
 */
export function cardExitingCustom() {
  'worklet';
  return (values: ExitAnimationsValues) => {
    'worklet';
    return {
      initialValues: {
        opacity: 1,
        transform: [{ scale: 1 }],
      },
      animations: {
        opacity: 0,
        transform: [{ scale: 0.95 }],
      },
    };
  };
}

// ---------------------------------------------------------------------------
// Modal animations
// ---------------------------------------------------------------------------

/**
 * Modal entering: slide down from above with spring physics.
 */
export const modalEntering = SlideInDown.springify().damping(18).stiffness(160).mass(0.9);

/**
 * Modal exiting: slide out downward.
 */
export const modalExiting = SlideOutDown.duration(250);

// ---------------------------------------------------------------------------
// List item animations
// ---------------------------------------------------------------------------

/**
 * List item entering: staggered slide from the right.
 *
 * ```tsx
 * <Animated.View entering={listItemEntering(index)} />
 * ```
 */
export function listItemEntering(index: number, baseDelay = DEFAULT_STAGGER_DELAY) {
  const clampedIndex = Math.min(index, MAX_STAGGER_INDEX);
  return SlideInRight.delay(clampedIndex * baseDelay)
    .duration(350)
    .springify()
    .damping(20)
    .stiffness(150);
}
