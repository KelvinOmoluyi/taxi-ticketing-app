import { useMemo } from 'react';

import { Dimensions, PixelRatio, useWindowDimensions } from 'react-native';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** Base dimensions — iPhone 14 / 15 baseline. */
const BASE_WIDTH = 375 as const;

// ---------------------------------------------------------------------------
// Breakpoints
// ---------------------------------------------------------------------------

export const Breakpoints = {
  phone: 0,
  tabletPortrait: 768,
  tabletLandscape: 1024,
  desktop: 1280,
} as const;

export type DeviceType = 'phone' | 'tabletPortrait' | 'tabletLandscape';

// ---------------------------------------------------------------------------
// Pure utility functions (non-hooks — use module-load screen size)
// ---------------------------------------------------------------------------

/**
 * Scale a *percentage* of the base width (375px) to the current screen width.
 *
 * ```ts
 * wp(50) // → half the screen width, scaled from 375px base
 * ```
 */
export function wp(percentage: number): number {
  const screenWidth = Dimensions.get('window').width;
  return PixelRatio.roundToNearestPixel((screenWidth * percentage) / 100);
}

/**
 * Scale a *percentage* of the base height (812px) to the current screen height.
 */
export function hp(percentage: number): number {
  const screenHeight = Dimensions.get('window').height;
  return PixelRatio.roundToNearestPixel((screenHeight * percentage) / 100);
}

/**
 * Returns a font size scaled proportionally to the screen width relative
 * to the 375px baseline. Caps scaling at ×1.35 so tablets don't get
 * absurdly large text.
 */
export function responsiveFont(size: number): number {
  const screenWidth = Dimensions.get('window').width;
  const scale = Math.min(screenWidth / BASE_WIDTH, 1.35);
  const newSize = size * scale;

  return Math.round(PixelRatio.roundToNearestPixel(newSize));
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

/**
 * Returns the current device type based on window width.
 */
export function useDeviceType(): DeviceType {
  const { width } = useWindowDimensions();

  return useMemo<DeviceType>(() => {
    if (width >= Breakpoints.tabletLandscape) return 'tabletLandscape';
    if (width >= Breakpoints.tabletPortrait) return 'tabletPortrait';
    return 'phone';
  }, [width]);
}

/**
 * Simple boolean check: is the device at least tablet-width?
 */
export function useIsTablet(): boolean {
  const { width } = useWindowDimensions();
  return width >= Breakpoints.tabletPortrait;
}

interface ScreenDimensions {
  readonly width: number;
  readonly height: number;
  readonly isLandscape: boolean;
  readonly isPortrait: boolean;
}

/**
 * Returns current screen dimensions plus orientation booleans.
 * Re-renders on resize / rotation.
 */
export function useScreenDimensions(): ScreenDimensions {
  const { width, height } = useWindowDimensions();

  return useMemo<ScreenDimensions>(
    () => ({
      width,
      height,
      isLandscape: width > height,
      isPortrait: height >= width,
    }),
    [width, height],
  );
}

/**
 * Pick a value based on the current device type.
 *
 * ```ts
 * const cols = useResponsiveValue(1, 2, 3);
 * ```
 *
 * - `phone` → first arg
 * - `tabletPortrait` → second arg (falls back to `phone` if omitted)
 * - `tabletLandscape` → third arg (falls back to `tablet`, then `phone`)
 */
export function useResponsiveValue<T>(phone: T, tablet?: T, landscape?: T): T {
  const deviceType = useDeviceType();

  return useMemo<T>(() => {
    switch (deviceType) {
      case 'tabletLandscape':
        return landscape ?? tablet ?? phone;
      case 'tabletPortrait':
        return tablet ?? phone;
      default:
        return phone;
    }
  }, [deviceType, phone, tablet, landscape]);
}

/**
 * Returns the number of grid columns appropriate for the current screen.
 *
 * ```ts
 * const cols = useColumns(2, 4); // 2 on phone, 4 on tablet
 * ```
 */
export function useColumns(phoneColumns: number, tabletColumns?: number): number {
  const isTablet = useIsTablet();
  return isTablet ? (tabletColumns ?? phoneColumns) : phoneColumns;
}
