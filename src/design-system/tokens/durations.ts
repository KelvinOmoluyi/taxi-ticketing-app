/**
 * BusGo Design System — Animation Duration Tokens
 *
 * Millisecond presets for consistent animation timing.
 * Pair with Reanimated's withTiming() or withSpring() configs.
 *
 * Usage:
 *   import { Durations } from '@/design-system/tokens';
 *   withTiming(1, { duration: Durations.fast })
 */

export const Durations = {
  /** 100ms — state changes, toggles, instant feedback */
  instant: 100,
  /** 200ms — micro-interactions, button presses, focus rings */
  fast: 200,
  /** 300ms — standard transitions, card reveals */
  normal: 300,
  /** 500ms — modal opens, page transitions */
  slow: 500,
  /** 800ms — elaborate reveals, staggered animations */
  lazy: 800,
  /** 1200ms — full-screen transitions, onboarding animations */
  verySlow: 1200,
} as const;

/** Type representing valid duration keys */
export type DurationKey = keyof typeof Durations;

/** Type representing valid duration values in ms */
export type DurationValue = (typeof Durations)[DurationKey];
