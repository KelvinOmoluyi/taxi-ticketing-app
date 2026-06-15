/**
 * BusGo Design System — Layout Tokens
 *
 * Reusable layout pattern constants.
 * Use these instead of hardcoding `flex: 1`, `flexDirection: 'row'`, etc.
 *
 * Usage:
 *   import { Layout } from '@/design-system/tokens';
 *   <View style={[Layout.fill, Layout.center]} />
 */

import { Platform, type FlexStyle, type ViewStyle } from 'react-native';

export const Layout = {
  /** Fill available space */
  fill: { flex: 1 } as const,

  /** Center content both axes */
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  } as const,

  /** Horizontal layout */
  row: {
    flexDirection: 'row',
  } as const,

  /** Horizontal, vertically centered */
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  } as const,

  /** Horizontal, spaced between, vertically centered */
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as const,

  /** Horizontal, evenly spaced */
  rowEvenly: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  } as const,

  /** Horizontal, spaced around, vertically centered */
  rowAround: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  } as const,

  /** Vertical layout (default, but explicit for clarity) */
  column: {
    flexDirection: 'column',
  } as const,

  /** Vertical, horizontally centered */
  columnCenter: {
    flexDirection: 'column',
    alignItems: 'center',
  } as const,

  /** Maximum content width for large screens / tablets */
  maxContentWidth: 800,

  /** Standard screen edge padding */
  screenPadding: {
    paddingHorizontal: 20,
  } as const,

  /** Absolute fill — covers parent entirely */
  absoluteFill: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as const,

  /** Absolute bottom — pinned to bottom edge */
  absoluteBottom: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
  } as const,

  /** Absolute top — pinned to top edge */
  absoluteTop: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
  } as const,

  /** Safe bottom padding for tab bar overlap on iOS */
  bottomTabInset: Platform.select({
    ios: 34,
    android: 0,
    default: 0,
  }) as number,

  /** Safe top inset (status bar) — approximate; use SafeAreaView for precision */
  topInset: Platform.select({
    ios: 59,
    android: 24,
    default: 0,
  }) as number,
} as const;

/** Type for the layout keys that are style objects */
export type LayoutStyleKey = {
  [K in keyof typeof Layout]: (typeof Layout)[K] extends FlexStyle | ViewStyle
    ? K
    : never;
}[keyof typeof Layout];
