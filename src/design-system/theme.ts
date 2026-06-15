import { createContext, createElement, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import { useColorScheme } from 'react-native';

import {
  Colors,
  Durations,
  Gradients,
  Layout,
  Radii,
  Shadows,
  Spacing,
  Typography,
} from '@/design-system/tokens';

// ---------------------------------------------------------------------------
// Theme composition
// ---------------------------------------------------------------------------

const buildTheme = (mode: 'light' | 'dark') =>
  ({
    colors: mode === 'dark' ? Colors.dark : Colors.light,
    spacing: Spacing,
    typography: Typography,
    radii: Radii,
    shadows: Shadows,
    gradients: Gradients,
    layout: Layout,
    durations: Durations,
  }) as const;

/**
 * Pre-built theme objects so we never reconstruct on every render.
 */
export const lightTheme = buildTheme('light');
export const darkTheme = buildTheme('dark');

// ---------------------------------------------------------------------------
// Derived types
// ---------------------------------------------------------------------------

/** The full composed theme object. */
export type Theme = typeof lightTheme;

/** Supported theme modes. */
export type ThemeMode = 'light' | 'dark';

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface ThemeContextValue {
  /** The active composed theme. */
  readonly theme: Theme;
  /** Current mode (`'light'` or `'dark'`). */
  readonly mode: ThemeMode;
  /** Toggle between light and dark. */
  readonly toggleTheme: () => void;
  /** Convenience boolean – `true` when dark mode is active. */
  readonly isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

interface ThemeProviderProps {
  /** Optional initial mode override. Defaults to system preference. */
  readonly initialMode?: ThemeMode;
  readonly children: ReactNode;
}

/**
 * Wraps the app with the BusGo theme context.
 *
 * Uses `useColorScheme()` from React Native to default to the system
 * preference. Provide `initialMode` to override.
 *
 * ```tsx
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({ initialMode, children }: ThemeProviderProps): JSX.Element {
  const systemScheme = useColorScheme();
  const defaultMode: ThemeMode = initialMode ?? (systemScheme === 'light' ? 'light' : 'dark');

  const [mode, setMode] = useState<ThemeMode>(defaultMode);

  const toggleTheme = useCallback((): void => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: mode === 'dark' ? darkTheme : lightTheme,
      mode,
      toggleTheme,
      isDark: mode === 'dark',
    }),
    [mode, toggleTheme],
  );

  return createElement(ThemeContext.Provider, { value }, children);
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

/**
 * Access the current theme, mode, and toggle function.
 *
 * Must be used within a `<ThemeProvider>`.
 */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (ctx === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}

/**
 * Convenience hook to grab a single semantic color from the active theme.
 *
 * ```ts
 * const bg = useThemeColor('background');
 * ```
 */
export function useThemeColor(colorKey: keyof Theme['colors']): string {
  const { theme } = useTheme();
  return theme.colors[colorKey];
}
