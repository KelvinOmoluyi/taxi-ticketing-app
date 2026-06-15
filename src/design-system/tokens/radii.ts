/**
 * BusGo Design System — Border Radius Tokens
 *
 * Consistent rounding scale for cards, buttons, inputs, and avatars.
 *
 * Usage:
 *   import { Radii } from '@/design-system/tokens';
 *   borderRadius: Radii.lg  // 16
 */

export const Radii = {
  /** 0px — no rounding */
  none: 0,
  /** 4px — subtle rounding (inputs, small chips) */
  xs: 4,
  /** 8px — standard rounding (buttons, tags) */
  sm: 8,
  /** 12px — medium rounding (cards, modals) */
  md: 12,
  /** 16px — generous rounding (feature cards) */
  lg: 16,
  /** 20px — prominent rounding (hero cards) */
  xl: 20,
  /** 24px — large rounding (ticket cards, bottom sheets) */
  '2xl': 24,
  /** 9999px — pill/circular (avatars, badges, FABs) */
  full: 9999,
} as const;

/** Type representing valid radius keys */
export type RadiiKey = keyof typeof Radii;

/** Type representing valid radius values */
export type RadiiValue = (typeof Radii)[RadiiKey];
