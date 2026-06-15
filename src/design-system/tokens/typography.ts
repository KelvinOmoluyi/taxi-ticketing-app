/**
 * BusGo Design System — Typography Tokens
 *
 * System-native fonts with a comprehensive type scale.
 * Uses Platform.select for cross-platform font family resolution.
 *
 * Usage:
 *   import { Typography } from '@/design-system/tokens';
 *   const style = Typography.headlineLarge;
 */

import { Platform, type TextStyle } from 'react-native';

/**
 * System font family resolved per platform.
 * iOS: system-ui (San Francisco), Android: sans-serif.
 */
const systemFont: string = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

const systemFontMono: string = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

/** Reusable font weight constants */
export const FontWeights = {
  regular: '400' as TextStyle['fontWeight'],
  medium: '500' as TextStyle['fontWeight'],
  semibold: '600' as TextStyle['fontWeight'],
  bold: '700' as TextStyle['fontWeight'],
  extrabold: '800' as TextStyle['fontWeight'],
} as const;

/** Individual typography style definitions */
interface TypographyStyle {
  readonly fontFamily: string;
  readonly fontSize: number;
  readonly fontWeight: TextStyle['fontWeight'];
  readonly lineHeight: number;
  readonly letterSpacing: number;
}

export const Typography = {
  /** 40px — splash/hero text */
  displayLarge: {
    fontFamily: systemFont,
    fontSize: 40,
    fontWeight: FontWeights.bold,
    lineHeight: 48,
    letterSpacing: -0.5,
  },
  /** 34px — major screen titles */
  displayMedium: {
    fontFamily: systemFont,
    fontSize: 34,
    fontWeight: FontWeights.bold,
    lineHeight: 42,
    letterSpacing: -0.3,
  },
  /** 28px — section hero text */
  displaySmall: {
    fontFamily: systemFont,
    fontSize: 28,
    fontWeight: FontWeights.bold,
    lineHeight: 36,
    letterSpacing: -0.2,
  },

  /** 26px — primary headings */
  headlineLarge: {
    fontFamily: systemFont,
    fontSize: 26,
    fontWeight: FontWeights.bold,
    lineHeight: 34,
    letterSpacing: -0.15,
  },
  /** 22px — secondary headings */
  headlineMedium: {
    fontFamily: systemFont,
    fontSize: 22,
    fontWeight: FontWeights.semibold,
    lineHeight: 30,
    letterSpacing: -0.1,
  },
  /** 18px — tertiary headings */
  headlineSmall: {
    fontFamily: systemFont,
    fontSize: 18,
    fontWeight: FontWeights.semibold,
    lineHeight: 26,
    letterSpacing: 0,
  },

  /** 20px — card titles, nav headers */
  titleLarge: {
    fontFamily: systemFont,
    fontSize: 20,
    fontWeight: FontWeights.semibold,
    lineHeight: 28,
    letterSpacing: 0,
  },
  /** 17px — list item titles */
  titleMedium: {
    fontFamily: systemFont,
    fontSize: 17,
    fontWeight: FontWeights.semibold,
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  /** 15px — compact titles */
  titleSmall: {
    fontFamily: systemFont,
    fontSize: 15,
    fontWeight: FontWeights.semibold,
    lineHeight: 22,
    letterSpacing: 0.1,
  },

  /** 17px — primary body copy */
  bodyLarge: {
    fontFamily: systemFont,
    fontSize: 17,
    fontWeight: FontWeights.regular,
    lineHeight: 26,
    letterSpacing: 0.15,
  },
  /** 15px — standard body text */
  bodyMedium: {
    fontFamily: systemFont,
    fontSize: 15,
    fontWeight: FontWeights.regular,
    lineHeight: 22,
    letterSpacing: 0.15,
  },
  /** 13px — compact body text */
  bodySmall: {
    fontFamily: systemFont,
    fontSize: 13,
    fontWeight: FontWeights.regular,
    lineHeight: 20,
    letterSpacing: 0.2,
  },

  /** 15px — button labels, nav items */
  labelLarge: {
    fontFamily: systemFont,
    fontSize: 15,
    fontWeight: FontWeights.semibold,
    lineHeight: 20,
    letterSpacing: 0.3,
  },
  /** 13px — secondary labels, chips */
  labelMedium: {
    fontFamily: systemFont,
    fontSize: 13,
    fontWeight: FontWeights.medium,
    lineHeight: 18,
    letterSpacing: 0.4,
  },
  /** 11px — small labels, badges */
  labelSmall: {
    fontFamily: systemFont,
    fontSize: 11,
    fontWeight: FontWeights.medium,
    lineHeight: 16,
    letterSpacing: 0.5,
  },

  /** 12px — supplementary text, timestamps */
  caption: {
    fontFamily: systemFont,
    fontSize: 12,
    fontWeight: FontWeights.regular,
    lineHeight: 16,
    letterSpacing: 0.3,
  },
} as const satisfies Record<string, TypographyStyle>;

/** Font families exported for direct use */
export const FontFamilies = {
  system: systemFont,
  mono: systemFontMono,
} as const;

/** Type representing valid typography scale keys */
export type TypographyKey = keyof typeof Typography;
