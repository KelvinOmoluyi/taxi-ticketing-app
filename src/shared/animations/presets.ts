import { Easing } from 'react-native-reanimated';
import type { WithSpringConfig, WithTimingConfig } from 'react-native-reanimated';

// ---------------------------------------------------------------------------
// Spring presets
// ---------------------------------------------------------------------------

/**
 * Predefined spring physics configs for `withSpring()`.
 *
 * Usage:
 * ```ts
 * withSpring(targetValue, SpringPresets.bouncy);
 * ```
 */
export const SpringPresets = {
  /** Smooth, natural movement. Good for general transitions. */
  gentle: {
    damping: 20,
    stiffness: 150,
    mass: 1,
  } satisfies WithSpringConfig,

  /** Playful overshoot. Great for micro-interactions & toasts. */
  bouncy: {
    damping: 12,
    stiffness: 180,
    mass: 0.8,
  } satisfies WithSpringConfig,

  /** Firm, no-nonsense snap. Good for tab switches & toggles. */
  stiff: {
    damping: 25,
    stiffness: 300,
    mass: 1,
  } satisfies WithSpringConfig,

  /** Fast & responsive with minimal overshoot. Ideal for press feedback. */
  snappy: {
    damping: 15,
    stiffness: 250,
    mass: 0.6,
  } satisfies WithSpringConfig,

  /** Heavy, deliberate movement. Good for large panels & modals. */
  slow: {
    damping: 30,
    stiffness: 100,
    mass: 1.2,
  } satisfies WithSpringConfig,
} as const;

// ---------------------------------------------------------------------------
// Timing presets
// ---------------------------------------------------------------------------

/**
 * Predefined timing configs for `withTiming()`.
 *
 * Usage:
 * ```ts
 * withTiming(targetValue, TimingPresets.fast);
 * ```
 */
export const TimingPresets = {
  /** 200ms ease-out. Snappy opacity / color changes. */
  fast: {
    duration: 200,
    easing: Easing.out(Easing.cubic),
  } satisfies WithTimingConfig,

  /** 300ms ease-in-out. Default for most transitions. */
  normal: {
    duration: 300,
    easing: Easing.inOut(Easing.cubic),
  } satisfies WithTimingConfig,

  /** 500ms ease-in-out. Dramatic reveals & full-screen transitions. */
  slow: {
    duration: 500,
    easing: Easing.inOut(Easing.cubic),
  } satisfies WithTimingConfig,

  /** 300ms linear. Progress bars, continuous animations. */
  linear: {
    duration: 300,
    easing: Easing.linear,
  } satisfies WithTimingConfig,
} as const;
