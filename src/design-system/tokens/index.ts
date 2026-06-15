/**
 * BusGo Design System — Token Barrel Export
 *
 * Single entry point for all design tokens.
 *
 * Usage:
 *   import { Colors, Spacing, Typography, Radii, Shadows } from '@/design-system/tokens';
 */

export { Colors, DarkColors, LightColors, Palette } from './colors';
export type { SemanticColor, ThemeName } from './colors';

export { Spacing } from './spacing';
export type { SpacingKey, SpacingValue } from './spacing';

export { Typography, FontWeights, FontFamilies } from './typography';
export type { TypographyKey } from './typography';

export { Radii } from './radii';
export type { RadiiKey, RadiiValue } from './radii';

export { Shadows, GlowShadows, DarkShadows } from './shadows';
export type { ShadowKey, GlowShadowKey } from './shadows';

export { Gradients } from './gradients';
export type { GradientKey } from './gradients';

export { Layout } from './layout';
export type { LayoutStyleKey } from './layout';

export {
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  BASE_WIDTH,
  BASE_HEIGHT,
  wp,
  hp,
  normalizeFont,
  isSmallDevice,
  isTablet,
  isLandscape,
} from './dimensions';

export { Durations } from './durations';
export type { DurationKey, DurationValue } from './durations';
