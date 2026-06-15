/**
 * BusGo Design System — Spacing Tokens
 *
 * 4px base unit spacing scale.
 * Usage:
 *   import { Spacing } from '@/design-system/tokens';
 *   paddingHorizontal: Spacing.lg  // 16
 */

export const Spacing = {
  /** 4px — hairline gaps, icon padding */
  xs: 4,
  /** 8px — tight spacing between related items */
  sm: 8,
  /** 12px — default inner padding */
  md: 12,
  /** 16px — standard component padding */
  lg: 16,
  /** 20px — screen edge padding */
  xl: 20,
  /** 24px — generous section spacing */
  '2xl': 24,
  /** 32px — major section gaps */
  '3xl': 32,
  /** 40px — large vertical rhythm */
  '4xl': 40,
  /** 48px — hero spacing */
  '5xl': 48,
  /** 64px — extra-large gaps */
  '6xl': 64,
  /** 80px — maximum spacing */
  '7xl': 80,
} as const;

/** Type representing the valid spacing keys */
export type SpacingKey = keyof typeof Spacing;

/** Type representing valid spacing values */
export type SpacingValue = (typeof Spacing)[SpacingKey];
