/**
 * BusGo Design System — Color Tokens
 *
 * HSL-based semantic color palette for light and dark themes.
 * Dark theme: near-black background with green-olive undertone, vibrant green accent.
 * Light theme: warm off-white, light grey surfaces, same vibrant accent.
 *
 * Usage:
 *   import { Colors } from '@/design-system/tokens';
 *   const bg = Colors.dark.background;
 */

/** Raw palette — not consumed directly by components */
export const Palette = {
  // Greens (accent family)
  green50: 'hsl(100, 85%, 95%)',
  green100: 'hsl(100, 80%, 85%)',
  green200: 'hsl(100, 80%, 72%)',
  green300: 'hsl(100, 82%, 62%)',
  green400: 'hsl(100, 85%, 50%)',  // primary accent  #5CE51A
  green500: 'hsl(100, 90%, 42%)',
  green600: 'hsl(100, 92%, 34%)',
  green700: 'hsl(100, 94%, 26%)',

  // Neutrals — dark theme (olive-tinted)
  dark900: 'hsl(80, 10%, 5%)',   // background
  dark800: 'hsl(80, 6%, 12%)',   // surface
  dark700: 'hsl(80, 6%, 18%)',   // surfaceElevated
  dark600: 'hsl(80, 5%, 24%)',   // borders / elevated-2
  dark500: 'hsl(80, 4%, 32%)',
  dark400: 'hsl(80, 4%, 40%)',
  dark300: 'hsl(80, 5%, 55%)',   // textSecondary
  dark200: 'hsl(80, 4%, 70%)',
  dark100: 'hsl(80, 3%, 85%)',

  // Neutrals — light theme (warm tints)
  light50: 'hsl(40, 20%, 98%)',   // background
  light100: 'hsl(40, 14%, 95%)',  // surface
  light200: 'hsl(40, 10%, 90%)',  // surfaceElevated
  light300: 'hsl(40, 8%, 82%)',   // borders
  light400: 'hsl(40, 6%, 64%)',   // textTertiary
  light500: 'hsl(40, 5%, 46%)',   // textSecondary
  light600: 'hsl(40, 6%, 30%)',
  light700: 'hsl(40, 8%, 18%)',
  light800: 'hsl(40, 10%, 10%)',  // textPrimary
  light900: 'hsl(40, 12%, 6%)',

  // Semantic status
  successGreen: 'hsl(145, 72%, 44%)',
  warningAmber: 'hsl(38, 92%, 50%)',
  errorRed: 'hsl(0, 84%, 60%)',
  infoBlue: 'hsl(210, 80%, 56%)',

  // Ticket accent colors
  ticketGreen: 'hsl(140, 70%, 48%)',
  ticketYellow: 'hsl(45, 95%, 55%)',
  ticketPink: 'hsl(350, 80%, 62%)',
  ticketBlue: 'hsl(215, 80%, 56%)',

  // Pure
  white: 'hsl(0, 0%, 100%)',
  black: 'hsl(0, 0%, 0%)',
  transparent: 'transparent',
} as const;

/** Semantic color tokens for the dark (default) theme */
export const DarkColors = {
  // Backgrounds
  background: Palette.dark900,
  surface: Palette.dark800,
  surfaceElevated: Palette.dark700,
  surfaceGlass: 'hsla(80, 6%, 12%, 0.65)',

  // Text
  textPrimary: Palette.white,
  textSecondary: Palette.dark300,
  textTertiary: Palette.dark400,
  textInverse: Palette.dark900,

  // Accent
  accent: Palette.green400,
  accentLight: Palette.green200,
  accentDark: Palette.green600,
  accentMuted: 'hsla(100, 85%, 50%, 0.15)',

  // Status
  success: Palette.successGreen,
  warning: Palette.warningAmber,
  error: Palette.errorRed,
  info: Palette.infoBlue,

  // Borders
  border: Palette.dark600,
  borderSubtle: 'hsla(80, 6%, 30%, 0.4)',

  // Overlay
  overlay: 'hsla(0, 0%, 0%, 0.6)',

  // Ticket card accents
  ticketGreen: Palette.ticketGreen,
  ticketYellow: Palette.ticketYellow,
  ticketPink: Palette.ticketPink,
  ticketBlue: Palette.ticketBlue,

  // UI elements
  tabBar: 'hsla(80, 6%, 10%, 0.92)',
  inputBackground: Palette.dark800,
  inputBorder: Palette.dark600,
  inputFocusBorder: Palette.green400,
  transparent: Palette.transparent,
} as const;

/** Semantic color tokens for the light theme */
export const LightColors = {
  // Backgrounds
  background: Palette.light50,
  surface: Palette.light100,
  surfaceElevated: Palette.light200,
  surfaceGlass: 'hsla(40, 14%, 95%, 0.72)',

  // Text
  textPrimary: Palette.light800,
  textSecondary: Palette.light500,
  textTertiary: Palette.light400,
  textInverse: Palette.white,

  // Accent — same vibrant green across both themes
  accent: Palette.green400,
  accentLight: Palette.green100,
  accentDark: Palette.green600,
  accentMuted: 'hsla(100, 85%, 50%, 0.10)',

  // Status
  success: Palette.successGreen,
  warning: Palette.warningAmber,
  error: Palette.errorRed,
  info: Palette.infoBlue,

  // Borders
  border: Palette.light300,
  borderSubtle: 'hsla(40, 8%, 70%, 0.4)',

  // Overlay
  overlay: 'hsla(0, 0%, 0%, 0.4)',

  // Ticket card accents
  ticketGreen: Palette.ticketGreen,
  ticketYellow: Palette.ticketYellow,
  ticketPink: Palette.ticketPink,
  ticketBlue: Palette.ticketBlue,

  // UI elements
  tabBar: 'hsla(40, 14%, 98%, 0.92)',
  inputBackground: Palette.white,
  inputBorder: Palette.light300,
  inputFocusBorder: Palette.green400,
  transparent: Palette.transparent,
} as const;

/**
 * Unified Colors map keyed by theme.
 * Use `Colors[theme]` to get the current semantic palette.
 */
export const Colors = {
  dark: DarkColors,
  light: LightColors,
  palette: Palette,
} as const;

/** Type representing the semantic color keys available in either theme */
export type SemanticColor = keyof typeof DarkColors;

/** Type for theme names */
export type ThemeName = 'dark' | 'light';
