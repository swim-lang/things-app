// design/typography.ts
// Single source of truth for typography. Swap the font constants below
// to change the entire app's type without touching component files.
//
// Currently wired to Klim Type Foundry:
//   display  → Signifier (serif)
//   body     → Söhne (sans)
//   mono     → Söhne Mono

export const fonts = {
  // Display — serif, used for heroes, task titles, reward names
  display: 'Signifier-Regular',
  displayItalic: 'Signifier-Italic',

  // Body — sans, used for UI, buttons, labels
  body: 'Sohne-Buch',          // Book / regular (400)
  bodyItalic: 'Sohne-BuchItalic',
  bodyMedium: 'Sohne-Kraftig',  // Kräftig / medium (500)
  bodySemibold: 'Sohne-Halbfett', // Halbfett / semibold (600)

  // Mono — used for tiny metadata, specs, mono labels
  mono: 'SohneMono-Buch',
  monoMedium: 'SohneMono-Kraftig',
} as const;

// Reusable text styles. Use these instead of inline font sizes.
export const type = {
  // Display — Signifier
  hero: {
    fontFamily: fonts.display,
    fontSize: 38,
    lineHeight: 38,
    letterSpacing: -0.8,
  },
  heroLarge: {
    fontFamily: fonts.display,
    fontSize: 46,
    lineHeight: 46,
    letterSpacing: -1,
  },
  taskTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 24,
    letterSpacing: -0.4,
  },
  // 17px and below: legibility wins. Use sans.
  taskTitleSmall: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.1,
  },
  sectionHead: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 22,
  },

  // Body — Söhne
  body: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  bodySmall: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 18,
  },
  bodyItalic: {
    fontFamily: fonts.bodyItalic,
    fontSize: 12,
    lineHeight: 17,
  },
  button: {
    fontFamily: fonts.bodySemibold,
    fontSize: 15,
    lineHeight: 18,
  },
  brand: {
    fontFamily: fonts.bodySemibold,
    fontSize: 14,
    letterSpacing: -0.2,
  },

  // Mono — Söhne Mono
  label: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase' as const,
  },
  caption: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 0.4,
  },
  meta: {
    fontFamily: fonts.mono,
    fontSize: 11,
  },
  chip: {
    fontFamily: fonts.mono,
    fontSize: 11,
    textTransform: 'uppercase' as const,
  },
} as const;
