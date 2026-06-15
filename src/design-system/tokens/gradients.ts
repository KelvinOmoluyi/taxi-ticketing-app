/**
 * BusGo Design System — Gradient Tokens
 *
 * Named gradient configurations for use with expo-linear-gradient.
 * Each gradient includes colors array and start/end points.
 *
 * Usage:
 *   import { Gradients } from '@/design-system/tokens';
 *   <LinearGradient {...Gradients.primary} style={styles.bg} />
 */

interface GradientConfig {
  readonly colors: readonly string[];
  readonly start: { readonly x: number; readonly y: number };
  readonly end: { readonly x: number; readonly y: number };
  readonly locations?: readonly number[];
}

export const Gradients = {
  /** Primary accent — vibrant green gradient for CTA buttons, highlights */
  primary: {
    colors: ['hsl(100, 85%, 50%)', 'hsl(120, 80%, 42%)'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  /** Dark surface — subtle depth for dark-theme backgrounds */
  dark: {
    colors: ['hsl(80, 10%, 5%)', 'hsl(80, 8%, 10%)'],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  /** Card glass — very subtle transparency shift for glass cards */
  card: {
    colors: [
      'hsla(80, 6%, 14%, 0.60)',
      'hsla(80, 6%, 10%, 0.40)',
    ],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  /** Light card — glass effect for light theme cards */
  cardLight: {
    colors: [
      'hsla(40, 14%, 98%, 0.72)',
      'hsla(40, 10%, 94%, 0.55)',
    ],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  /** Shimmer — for skeleton loading animations */
  shimmer: {
    colors: [
      'hsla(80, 6%, 18%, 0.0)',
      'hsla(80, 6%, 24%, 0.5)',
      'hsla(80, 6%, 18%, 0.0)',
    ],
    start: { x: 0, y: 0.5 },
    end: { x: 1, y: 0.5 },
    locations: [0, 0.5, 1],
  },

  /** Light shimmer — skeleton loading for light theme */
  shimmerLight: {
    colors: [
      'hsla(40, 10%, 90%, 0.0)',
      'hsla(40, 10%, 96%, 0.6)',
      'hsla(40, 10%, 90%, 0.0)',
    ],
    start: { x: 0, y: 0.5 },
    end: { x: 1, y: 0.5 },
    locations: [0, 0.5, 1],
  },

  /** Overlay — dark fade for image overlays, scrims */
  overlay: {
    colors: [
      'hsla(0, 0%, 0%, 0.0)',
      'hsla(0, 0%, 0%, 0.65)',
    ],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  /** Accent soft — muted green for subtle backgrounds */
  accentSoft: {
    colors: [
      'hsla(100, 85%, 50%, 0.08)',
      'hsla(100, 85%, 50%, 0.02)',
    ],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  /** Sunset — warm decorative gradient for promo cards */
  sunset: {
    colors: ['hsl(30, 90%, 55%)', 'hsl(350, 80%, 55%)'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  /** Ocean — cool decorative gradient for info/travel cards */
  ocean: {
    colors: ['hsl(200, 80%, 50%)', 'hsl(240, 70%, 55%)'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  /** Ticket green — colored band for green ticket cards */
  ticketGreen: {
    colors: ['hsl(140, 70%, 48%)', 'hsl(160, 65%, 40%)'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },

  /** Ticket yellow — colored band for yellow ticket cards */
  ticketYellow: {
    colors: ['hsl(45, 95%, 55%)', 'hsl(35, 90%, 50%)'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },

  /** Ticket pink — colored band for pink ticket cards */
  ticketPink: {
    colors: ['hsl(350, 80%, 62%)', 'hsl(340, 75%, 52%)'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },

  /** Ticket blue — colored band for blue ticket cards */
  ticketBlue: {
    colors: ['hsl(215, 80%, 56%)', 'hsl(230, 75%, 50%)'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },
} as const satisfies Record<string, GradientConfig>;

/** Type representing valid gradient keys */
export type GradientKey = keyof typeof Gradients;
