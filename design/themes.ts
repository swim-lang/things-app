// design/themes.ts
// Three palette presets. Only the three accent colors vary;
// base/ink/surface/muted stay constant so nothing breaks.
//
// To add a new theme: add another entry below, add its id to ThemeId,
// and it'll automatically appear in the Settings picker.

export type ThemeId = 'clay' | 'plum' | 'rust';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  description: string;
  // The three accents — everything else comes from tokens.ts
  primary: string;   // hero/featured fills (was "clay")
  secondary: string; // stats / avatar / accepted states (was "sage")
  tertiary: string;  // dread tags / warm notices (was "butter")
}

export const themes: Record<ThemeId, ThemePalette> = {
  clay: {
    id: 'clay',
    name: 'Clay & Sage',
    description: 'Warm earth. The default.',
    primary: '#C67D5A',
    secondary: '#8FA082',
    tertiary: '#E8D78A',
  },
  plum: {
    id: 'plum',
    name: 'Plum & Moss',
    description: 'Cool earth. Moodier, quieter.',
    primary: '#8E6585',
    secondary: '#7C8C63',
    tertiary: '#E5CCA8',
  },
  rust: {
    id: 'rust',
    name: 'Rust & Sky',
    description: 'Bolder. Deep rust with dusty sky.',
    primary: '#B25D3F',
    secondary: '#8AA0AD',
    tertiary: '#ECD8A7',
  },
};

export const defaultThemeId: ThemeId = 'clay';
