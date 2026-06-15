/**
 * BusGo Design System — Dimension Tokens & Responsive Helpers
 *
 * Screen-relative sizing utilities based on iPhone 375×812 as the reference device.
 *
 * Usage:
 *   import { wp, hp, normalizeFont, isTablet } from '@/design-system/tokens';
 *   width: wp(90)       // 90% of screen width, scaled from 375 base
 *   fontSize: normalizeFont(16)
 */

import { Dimensions, PixelRatio } from 'react-native';

// ---------------------------------------------------------------------------
// Screen constants (initial values — use useWindowDimensions for reactive)
// ---------------------------------------------------------------------------

const { width, height } = Dimensions.get('window');

/** Current screen width in points */
export const SCREEN_WIDTH: number = width;

/** Current screen height in points */
export const SCREEN_HEIGHT: number = height;

/** Reference device width (iPhone SE / iPhone 12 mini base) */
export const BASE_WIDTH: number = 375;

/** Reference device height (iPhone X / 12 base) */
export const BASE_HEIGHT: number = 812;

// ---------------------------------------------------------------------------
// Percentage-based helpers
// ---------------------------------------------------------------------------

/**
 * Width percentage — returns a pixel value that represents
 * the given percentage of the screen width, scaled from the 375px base.
 *
 * @param percentage - 0–100 value representing desired width percentage
 * @returns Rounded pixel value
 *
 * @example
 *   wp(50)  // half the screen width, ~187.5 on a 375px device
 */
export function wp(percentage: number): number {
  return PixelRatio.roundToNearestPixel((SCREEN_WIDTH * percentage) / 100);
}

/**
 * Height percentage — returns a pixel value that represents
 * the given percentage of the screen height, scaled from the 812px base.
 *
 * @param percentage - 0–100 value representing desired height percentage
 * @returns Rounded pixel value
 */
export function hp(percentage: number): number {
  return PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * percentage) / 100);
}

// ---------------------------------------------------------------------------
// Font normalization
// ---------------------------------------------------------------------------

/** Scale factor for the current device relative to the 375px base */
const fontScale: number = SCREEN_WIDTH / BASE_WIDTH;

/**
 * Normalizes a font size relative to the reference 375px device width.
 * Ensures text scales proportionally on different screen sizes while
 * staying readable via PixelRatio rounding.
 *
 * @param size - Design-spec font size (based on 375px device)
 * @returns Normalized, pixel-rounded font size
 *
 * @example
 *   normalizeFont(16)  // 16 on 375px, ~17 on 390px, ~19 on 414px
 */
export function normalizeFont(size: number): number {
  const newSize = size * fontScale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
}

// ---------------------------------------------------------------------------
// Device type checks
// ---------------------------------------------------------------------------

/** True if the shortest screen dimension is < 375px (e.g., iPhone SE 1st gen) */
export const isSmallDevice: boolean = Math.min(SCREEN_WIDTH, SCREEN_HEIGHT) < 375;

/**
 * True if the shortest screen dimension ≥ 768px (iPad, Android tablets).
 * Use this to switch to tablet-optimized layouts.
 */
export const isTablet: boolean = Math.min(SCREEN_WIDTH, SCREEN_HEIGHT) >= 768;

/** True if the device is in landscape orientation at launch */
export const isLandscape: boolean = SCREEN_WIDTH > SCREEN_HEIGHT;
