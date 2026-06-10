# BusGo (bruzo) — AI Agent Guidelines

> **Every AI model working on this codebase MUST read and follow these rules.**

---

## 0. Golden Rule — Read the Docs First

Expo SDK 56 introduced breaking changes across navigation, UI, styling, and APIs.
**Before writing ANY code**, consult the versioned docs:

📖 https://docs.expo.dev/versions/v56.0.0/

Do NOT rely on memorized knowledge from older Expo/React Native versions.
Always verify API signatures, import paths, and component props against the v56 docs.

---

## 1. Project Identity

| Key | Value |
|---|---|
| **App name** | BusGo |
| **Package name** | `bruzo` |
| **Platform** | iOS + Android (cross-platform) |
| **Framework** | React Native 0.85 + Expo SDK 56 (managed workflow) |
| **Language** | TypeScript (strict mode) |
| **Routing** | Expo Router (file-based, typed routes enabled) |
| **Entry point** | `expo-router/entry` |
| **Source root** | `src/` |
| **Path aliases** | `@/*` → `./src/*`, `@/assets/*` → `./assets/*` |

---

## 2. Architecture — Feature-Based

Use **feature-based architecture**. Code is organized by domain feature, not by technical layer.

```
src/
├── app/                          # Expo Router file-based routes (screens/layouts ONLY)
│   ├── _layout.tsx               # Root layout
│   ├── (auth)/                   # Auth route group
│   ├── (tabs)/                   # Main tab navigator group
│   └── ...
├── features/                     # ⭐ Feature modules (the heart of the app)
│   ├── auth/
│   │   ├── components/           # Auth-specific components
│   │   ├── hooks/                # Auth-specific hooks
│   │   ├── services/             # Auth API calls, logic
│   │   ├── stores/               # Auth state (slices)
│   │   ├── types/                # Auth TypeScript types
│   │   └── utils/                # Auth helpers
│   ├── booking/
│   ├── search/
│   ├── seat-selection/
│   ├── payment/
│   ├── ticket/
│   ├── trips/
│   ├── wallet/
│   ├── tracking/
│   └── notifications/
├── shared/                       # Cross-cutting shared code
│   ├── components/               # Reusable UI components (Button, Card, Input, etc.)
│   │   ├── ComponentName.tsx         # Default / shared implementation
│   │   ├── ComponentName.ios.tsx     # iOS-specific (Liquid Glass)
│   │   └── ComponentName.android.tsx # Android-specific (Blur/Glassmorphism)
│   ├── hooks/                    # Shared custom hooks
│   ├── services/                 # Shared API client, storage wrappers
│   ├── stores/                   # Global state (theme, user session)
│   ├── types/                    # Shared TypeScript types & interfaces
│   ├── utils/                    # Pure utility functions
│   └── animations/               # Shared animation presets & helpers
├── design-system/                # ⭐ Design tokens & theme
│   ├── tokens/
│   │   ├── colors.ts             # Color palette (light + dark)
│   │   ├── spacing.ts            # Spacing scale
│   │   ├── typography.ts         # Font families, sizes, weights, line heights
│   │   ├── radii.ts              # Border radii
│   │   ├── shadows.ts            # Box shadows (CSS-style, NOT elevation)
│   │   ├── gradients.ts          # Gradient definitions
│   │   ├── layout.ts             # Layout tokens (flex: 1, max widths, insets)
│   │   ├── dimensions.ts         # Responsive dimension helpers (screen-based)
│   │   ├── durations.ts          # Animation duration presets
│   │   └── index.ts              # Re-export all tokens
│   ├── theme.ts                  # Composed theme object (light/dark)
│   └── responsive.ts             # Responsive breakpoint utilities
├── constants/                    # App-wide constants (API URLs, config, enums)
└── global.css                    # CSS custom properties (web only)
```

### Rules

- **`src/app/`** contains ONLY route files and layout files. No business logic, no heavy components. Screens in `app/` import and compose from `features/` and `shared/`.
- **Each feature folder** is self-contained. A feature should never import from another feature directly — use shared code or events/state.
- **`shared/`** is for truly reusable, feature-agnostic code.
- **`design-system/`** is for tokens and theme only — no React components live here.
- When creating a new feature, scaffold the full folder structure (`components/`, `hooks/`, `services/`, `stores/`, `types/`, `utils/`). Only omit folders that are genuinely empty.

---

## 3. Platform-Specific Components

React Native resolves platform-specific files automatically via extensions:

```
ComponentName.tsx           → Default / fallback
ComponentName.ios.tsx       → iOS only
ComponentName.android.tsx   → Android only
```

### When to Split

Create platform-specific versions **only** when the implementation differs significantly:

| Scenario | Approach |
|---|---|
| **Liquid Glass** (iOS) vs **BlurView / Glassmorphism** (Android) | `.ios.tsx` + `.android.tsx` |
| **Platform-specific navigation chrome** | `.ios.tsx` + `.android.tsx` |
| **Minor prop differences** (e.g., a boolean flag) | Single file with `Platform.select()` or `Platform.OS` |
| **No difference at all** | Single `.tsx` file |

### Imports

Always import **without** the extension. React Native's module resolver handles it:

```tsx
// ✅ Correct
import { GlassCard } from '@/shared/components/GlassCard';

// ❌ Wrong — never include the platform extension
import { GlassCard } from '@/shared/components/GlassCard.ios';
```

### Shared Interface

All platform variants of a component **MUST export the same Props interface and component name**. Define the shared props type in a separate `.types.ts` file or in the default `.tsx` if one exists:

```tsx
// GlassCard.types.ts
export interface GlassCardProps {
  children: React.ReactNode;
  intensity?: number;
  style?: StyleProp<ViewStyle>;
}
```

---

## 4. Visual Design System

### 4.1 Immersive, Native-Feeling UI

This app must feel **premium, immersive, and alive**. Every screen should feel polished.

- **iOS**: Use Apple's **Liquid Glass** effect (available in Expo SDK 56 via `expo-glass-effect`) for cards, modals, tab bars, and headers. Embrace the native iOS 26 design language.
- **Android**: Use **BlurView + glassmorphism** (semi-transparent backgrounds, blurred backdrop, subtle borders) to achieve a similar premium glass effect.
- Both platforms: vibrant gradients, smooth radius, depth via layering — NOT via `elevation` or `shadowOffset`.

### 4.2 Shadows — CSS-Style Only

**NEVER use** the legacy React Native shadow props (`elevation`, `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`).

**ALWAYS use** the CSS-style `boxShadow` property, which is now supported in React Native:

```tsx
// ✅ Correct — CSS-style boxShadow
const styles = StyleSheet.create({
  card: {
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
  },
});

// ❌ NEVER do this
const styles = StyleSheet.create({
  card: {
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
```

Define shadow presets in `design-system/tokens/shadows.ts`:

```tsx
export const Shadows = {
  xs: '0px 1px 2px rgba(0, 0, 0, 0.05)',
  sm: '0px 2px 4px rgba(0, 0, 0, 0.06)',
  md: '0px 4px 12px rgba(0, 0, 0, 0.08)',
  lg: '0px 8px 24px rgba(0, 0, 0, 0.10)',
  xl: '0px 16px 48px rgba(0, 0, 0, 0.12)',
} as const;
```

### 4.3 Gradients — CSS-Style

Use CSS-style `backgroundImage` with `linear-gradient()` for gradient backgrounds where supported, or use `expo-linear-gradient` for full cross-platform support. Define gradient presets in `design-system/tokens/gradients.ts`.

### 4.4 Colors

- Use HSL-based color definitions for easy manipulation.
- All colors go in `design-system/tokens/colors.ts`.
- Support both **light** and **dark** modes.
- Use semantic color names (`surface`, `surfaceElevated`, `textPrimary`, `textSecondary`, `accent`, `success`, `warning`, `error`) — NOT raw color names like `blue` or `red`.

### 4.5 Typography

- Use **system fonts** (`system-ui` on iOS, `Roboto` / system default on Android) for native feel.
- Define a complete type scale in `design-system/tokens/typography.ts`:
  - `displayLarge`, `displayMedium`, `displaySmall`
  - `headlineLarge`, `headlineMedium`, `headlineSmall`
  - `titleLarge`, `titleMedium`, `titleSmall`
  - `bodyLarge`, `bodyMedium`, `bodySmall`
  - `labelLarge`, `labelMedium`, `labelSmall`
  - `caption`
- Each entry: `{ fontFamily, fontSize, fontWeight, lineHeight, letterSpacing }`

### 4.6 Spacing & Sizing

- Use a **4px base unit** spacing scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80`.
- Name them semantically: `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl`, `6xl`, `7xl`.
- Define in `design-system/tokens/spacing.ts`.

### 4.7 Border Radii

- Define a radius scale: `xs: 4`, `sm: 8`, `md: 12`, `lg: 16`, `xl: 20`, `2xl: 24`, `full: 9999`.
- Store in `design-system/tokens/radii.ts`.

---

## 5. Responsive Design & Dimensions

### 5.1 Screen Dimensions API

Use React Native's `Dimensions` API and `useWindowDimensions` hook for responsive sizing:

```tsx
import { useWindowDimensions } from 'react-native';
```

Define responsive helpers in `design-system/responsive.ts`:

```tsx
// Breakpoints
export const Breakpoints = {
  phone: 0,
  tabletPortrait: 768,
  tabletLandscape: 1024,
} as const;

// Helper to check device type
export function useDeviceType() { /* ... */ }

// Scale a value relative to screen width (base: 375px iPhone)
export function wp(percentage: number): number { /* ... */ }

// Scale a value relative to screen height (base: 812px iPhone)
export function hp(percentage: number): number { /* ... */ }
```

### 5.2 iPad / Tablet Support

- **Always** consider iPad layouts when building UI.
- Use `useWindowDimensions()` to adapt layouts — wider cards, multi-column grids, larger touch targets.
- Test components at both phone (375px) and tablet (768px+) widths.
- Use `maxWidth` constraints so content doesn't stretch edge-to-edge on large screens.
- Consider split-view / side-by-side layouts for tablet on key screens (search results + detail).

### 5.3 Layout Tokens

Define common layout values in `design-system/tokens/layout.ts`:

```tsx
export const Layout = {
  fill: { flex: 1 } as const,
  center: { justifyContent: 'center', alignItems: 'center' } as const,
  row: { flexDirection: 'row' } as const,
  maxContentWidth: 800,
  screenPadding: { paddingHorizontal: 20 } as const,
  // ... more as needed
} as const;
```

**Never hardcode `flex: 1`** or similar layout patterns inline. Always reference `Layout.fill`, etc.

---

## 6. Animations & Interactions

### 6.1 Animation Library

Use **React Native Reanimated 4** (already installed) for all animations.
Use `react-native-gesture-handler` for gesture-driven interactions.

### 6.2 Animation Requirements

Every screen and interaction should feel alive:

| Category | Examples |
|---|---|
| **Screen transitions** | Expo Router custom transitions, shared element transitions |
| **Shared element transitions** | Bus card → detail screen, ticket card → e-ticket |
| **Micro-interactions** | Button press scale, toggle switches, checkbox ticks |
| **Loading states** | Skeleton screens with shimmer, pulsing placeholders |
| **List animations** | Staggered fade-in on mount, swipe-to-dismiss |
| **Scroll-driven** | Parallax headers, collapsing toolbars, sticky elements |
| **SVG animations** | Animated illustrations on onboarding, empty states, success screens |
| **Haptic feedback** | Pair key interactions with haptics (Expo Haptics) |
| **Layout animations** | `LayoutAnimation` or Reanimated layout transitions for list reordering |

### 6.3 Animation Presets

Define reusable animation configs in `shared/animations/`:

```
shared/animations/
├── presets.ts          # Spring configs, timing configs
├── transitions.ts      # Screen transition animations
├── micro.ts            # Micro-interaction helpers (press scale, etc.)
└── entering-exiting.ts # Reanimated entering/exiting animations
```

### 6.4 Router Transitions

Leverage Expo Router's transition API for immersive screen-to-screen animations:
- Custom push/pop/modal transitions
- Shared element transitions between routes (e.g., bus card → detail page)
- Gesture-driven back navigation with spring physics

### 6.5 Performance Rules

- **Never animate on the JS thread.** All animations MUST run on the UI thread via Reanimated worklets.
- Use `useAnimatedStyle` and `useSharedValue` — never `Animated.Value` from the old API.
- Prefer `withSpring()` over `withTiming()` for organic, natural feel.
- Memoize animated components and avoid re-renders during animation.

---

## 7. Component Guidelines

### 7.1 Composition Over Configuration

Prefer composable components over mega-components with dozens of props:

```tsx
// ✅ Composable
<Card>
  <Card.Header title="Lagos → Abuja" />
  <Card.Body>...</Card.Body>
  <Card.Footer>...</Card.Footer>
</Card>

// ❌ Mega-component
<Card title="..." body="..." footer="..." headerIcon="..." />
```

### 7.2 Component File Structure

```
ComponentName/
├── ComponentName.tsx             # Default implementation
├── ComponentName.ios.tsx         # iOS-specific (if needed)
├── ComponentName.android.tsx     # Android-specific (if needed)
├── ComponentName.types.ts        # Props & types
├── ComponentName.styles.ts       # StyleSheet (if complex)
└── index.ts                      # Re-export
```

For simple components, a single file is fine. Only scaffold the full structure for complex components.

### 7.3 Export Pattern

- Use **named exports** for components (not default exports).
- Re-export from `index.ts` barrel files per feature/directory.

### 7.4 Styling

- Use `StyleSheet.create()` for static styles.
- Use Reanimated `useAnimatedStyle()` for animated styles.
- **Never use inline style objects** (they create new references each render).
- Reference design tokens from `@/design-system/tokens` — never hardcode colors, spacing, font sizes, or radii.

---

## 8. State Management

- Use **Redux Toolkit** with slices for global state.
- Use **RTK Query** for server state (API calls, caching, optimistic updates).
- Use React's built-in `useState` / `useReducer` for local component state.
- Keep state as close to where it's used as possible.

---

## 9. Forms & Validation

- Use **React Hook Form** for all forms (login, signup, passenger details, search).
- Use **Zod** for schema validation.
- Create reusable form field components that integrate with RHF's `Controller`.

---

## 10. Navigation Patterns

- Use Expo Router's file-based routing exclusively.
- Use **route groups** `(groupName)` for logical grouping (e.g., `(auth)`, `(tabs)`).
- Use **typed routes** (enabled in `app.json` via `experiments.typedRoutes`).
- Define a clear navigation hierarchy:
  - Onboarding → Auth stack → Main tabs → Modal/detail stacks

---

## 11. Performance Standards

- **Target 60fps** on all animations and scrolls.
- Use `React.memo()` on list item components.
- Use `FlashList` (from `@shopify/flash-list`) instead of `FlatList` for long lists.
- Lazy-load heavy screens with `React.lazy()` or Expo Router's lazy loading.
- Use `expo-image` (already installed) instead of `<Image>` for optimized image loading.
- Minimize re-renders: avoid anonymous functions in JSX, use `useCallback` / `useMemo` appropriately.

---

## 12. Code Quality Standards

### TypeScript

- **Strict mode** is on — respect it. No `any` types unless absolutely unavoidable (and add a `// TODO` comment explaining why).
- Define explicit return types on exported functions.
- Use `interface` for object shapes, `type` for unions/intersections.
- Use `as const` for constant objects and arrays.

### Naming Conventions

| Entity | Convention | Example |
|---|---|---|
| Components | PascalCase | `SeatMap.tsx` |
| Hooks | camelCase with `use` prefix | `useBooking.ts` |
| Utils/helpers | camelCase | `formatCurrency.ts` |
| Types/interfaces | PascalCase | `BookingDetails` |
| Constants | SCREAMING_SNAKE_CASE or PascalCase | `API_BASE_URL`, `Colors` |
| Folders | kebab-case | `seat-selection/` |
| Design tokens | camelCase | `spacing.md`, `colors.textPrimary` |

### Imports

- Use path aliases (`@/features/...`, `@/shared/...`, `@/design-system/...`).
- Order imports: React → Expo/RN → third-party → internal (with blank lines between groups).

---

## 13. Accessibility

- Every touchable element must have an `accessibilityLabel`.
- Use semantic roles (`accessibilityRole`): `button`, `header`, `link`, `image`, etc.
- Support dynamic type / font scaling.
- Ensure minimum touch target size of 44×44 points.
- Test with screen readers (VoiceOver on iOS, TalkBack on Android).

---

## 14. Testing

- **Unit tests**: Jest + React Native Testing Library for components and hooks.
- **E2E tests**: Detox for critical user flows.
- Write tests alongside feature code in a `__tests__/` folder within each feature.

---

## 15. Git & Code Hygiene

- Keep commits small and focused.
- Never commit `node_modules/`, `.expo/`, or build artifacts.
- Preserve existing comments and docstrings unless directly modifying related code.
- Remove all `console.log` statements before committing (use a proper logger utility).

---

## 16. Dependencies — Approved List

Only install dependencies that are necessary. Prefer Expo-provided packages over third-party when available.

| Purpose | Package |
|---|---|
| Navigation | `expo-router` (already installed) |
| Animations | `react-native-reanimated` (already installed) |
| Gestures | `react-native-gesture-handler` (already installed) |
| Images | `expo-image` (already installed) |
| Glass effect | `expo-glass-effect` (already installed) |
| State mgmt | `@reduxjs/toolkit`, `react-redux` |
| API calls | `@reduxjs/toolkit/query` (RTK Query) |
| Forms | `react-hook-form`, `zod`, `@hookform/resolvers` |
| Maps | `react-native-maps` |
| QR code | `react-native-qrcode-svg` |
| SVG | `react-native-svg` |
| Notifications | `expo-notifications` |
| Haptics | `expo-haptics` |
| Secure storage | `expo-secure-store` |
| Local storage | `@react-native-async-storage/async-storage` |
| Fast lists | `@shopify/flash-list` |
| Blur (Android) | `expo-blur` |
| Linear gradient | `expo-linear-gradient` |
| Icons | `@expo/vector-icons` |
| Payment | `@stripe/stripe-react-native` or Paystack SDK |

**Do NOT install** packages without checking if Expo SDK 56 already provides the functionality.

---

## 17. Summary Checklist for Every PR / Change

Before considering any code change complete, verify:

- [ ] Uses design tokens — no hardcoded colors, spacing, font sizes, radii, or shadows
- [ ] No legacy shadow/elevation — only CSS-style `boxShadow`
- [ ] Platform-specific files where needed (`.ios.tsx` / `.android.tsx`)
- [ ] Responsive — looks good on iPhone SE, iPhone 16 Pro Max, iPad, and Android tablets
- [ ] Animations run on UI thread (Reanimated worklets)
- [ ] Accessible — labels, roles, touch targets
- [ ] TypeScript strict — no `any`, explicit types on exports
- [ ] Feature-based folder structure followed
- [ ] No inline styles — `StyleSheet.create()` or animated styles only
- [ ] Performance — memoized list items, optimized images, no unnecessary re-renders
