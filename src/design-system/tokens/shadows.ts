/**
 * BusGo Design System — Shadow Tokens
 *
 * CSS-style boxShadow strings ONLY.
 * NEVER use elevation, shadowColor, shadowOffset, shadowOpacity, or shadowRadius.
 *
 * Usage:
 *   import { Shadows } from '@/design-system/tokens';
 *   boxShadow: Shadows.md
 */

// ---------------------------------------------------------------------------
// Neutral depth shadows
// ---------------------------------------------------------------------------

export const Shadows = {
  /** Minimal — subtle lift for chips, badges */
  xs: '0px 1px 2px rgba(0, 0, 0, 0.05)',
  /** Light — buttons, small cards */
  sm: '0px 2px 4px rgba(0, 0, 0, 0.06)',
  /** Standard — cards, inputs */
  md: '0px 4px 12px rgba(0, 0, 0, 0.08)',
  /** Prominent — modals, floating action buttons */
  lg: '0px 8px 24px rgba(0, 0, 0, 0.10)',
  /** Maximum — bottom sheets, dialogs */
  xl: '0px 16px 48px rgba(0, 0, 0, 0.12)',
} as const;

// ---------------------------------------------------------------------------
// Colored / accent glow shadows — for premium CTA and accent elements
// ---------------------------------------------------------------------------

export const GlowShadows = {
  /** Subtle green glow — accent cards, selected states */
  accentSoft: '0px 4px 16px rgba(92, 229, 26, 0.15)',
  /** Medium green glow — primary buttons */
  accentMedium: '0px 6px 24px rgba(92, 229, 26, 0.25)',
  /** Strong green glow — hero CTA buttons */
  accentStrong: '0px 8px 32px rgba(92, 229, 26, 0.35)',

  /** Ticket green glow */
  ticketGreen: '0px 4px 16px rgba(56, 199, 97, 0.20)',
  /** Ticket yellow glow */
  ticketYellow: '0px 4px 16px rgba(230, 190, 30, 0.20)',
  /** Ticket pink glow */
  ticketPink: '0px 4px 16px rgba(224, 90, 105, 0.20)',
  /** Ticket blue glow */
  ticketBlue: '0px 4px 16px rgba(60, 130, 224, 0.20)',

  /** Error state glow */
  error: '0px 4px 16px rgba(239, 68, 68, 0.20)',
  /** Warning state glow */
  warning: '0px 4px 16px rgba(234, 179, 8, 0.20)',
  /** Success state glow */
  success: '0px 4px 16px rgba(56, 199, 97, 0.20)',
} as const;

// ---------------------------------------------------------------------------
// Dark-theme optimized shadows (slightly stronger for dark backgrounds)
// ---------------------------------------------------------------------------

export const DarkShadows = {
  xs: '0px 1px 3px rgba(0, 0, 0, 0.20)',
  sm: '0px 2px 6px rgba(0, 0, 0, 0.25)',
  md: '0px 4px 14px rgba(0, 0, 0, 0.30)',
  lg: '0px 8px 28px rgba(0, 0, 0, 0.35)',
  xl: '0px 16px 52px rgba(0, 0, 0, 0.40)',
} as const;

/** Type representing neutral shadow keys */
export type ShadowKey = keyof typeof Shadows;

/** Type representing glow shadow keys */
export type GlowShadowKey = keyof typeof GlowShadows;
