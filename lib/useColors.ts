import { useMemo } from 'react';
import { useStore } from './store';
import { themes } from '../design/themes';
import { colors as baseColors } from '../design/tokens';

/**
 * Returns the current theme palette merged with the invariant base tokens.
 *
 * Usage:
 *   const c = useColors();
 *   <View style={{ backgroundColor: c.clay }} />
 *
 * The old token names (clay/sage/butter) are preserved so existing code still
 * reads naturally — they just now point at whichever theme is selected.
 */
export function useColors() {
  const { settings } = useStore();
  const theme = themes[settings.theme] ?? themes.clay;

  return useMemo(
    () => ({
      ...baseColors,
      // Override the theme-variable slots with the active palette
      clay: theme.primary,
      sage: theme.secondary,
      butter: theme.tertiary,
    }),
    [theme.primary, theme.secondary, theme.tertiary],
  );
}
