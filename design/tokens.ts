// design/tokens.ts
// Single source of truth for Things design language.
//
// The three accent slots (clay / sage / butter) are mutable so themes can
// swap them at runtime. Everything else is invariant.
// See design/themes.ts for the palette presets.

export const colors = {
  base: '#EFE8D8',        // warm cream, app background (invariant)
  ink: '#1F1D1A',         // near-black, primary text & borders (invariant)
  clay: '#C67D5A',        // primary accent — theme slot 1
  sage: '#8FA082',        // secondary accent — theme slot 2
  butter: '#E8D78A',      // tertiary accent — theme slot 3
  surface: '#FFFFFF',     // card white (invariant)
  muted: '#706C5F',       // caption & inactive text (invariant)
  mutedBorder: '#C7C2B2', // subtle inactive borders (invariant)
  overlay: '#2D2A25',     // modal backdrop (invariant)
  inkSoft: '#3A3732',     // dark card dividers (invariant)
};

/** Apply a theme palette by mutating the shared colors object.
 *  Tree must remount after calling this so StyleSheet.create re-runs. */
export function applyTheme(palette: { primary: string; secondary: string; tertiary: string }) {
  colors.clay = palette.primary;
  colors.sage = palette.secondary;
  colors.butter = palette.tertiary;
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const borders = {
  hairline: 1,
  standard: 1.5,
} as const;

export const radius = {
  none: 0,
  chip: 0,
  pill: 999,
} as const;

export type Colors = typeof colors;
export type Spacing = typeof spacing;
