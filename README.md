# Things

A small, quiet app for people who freeze when it's time to begin.

> "You know what to do. The hard part is starting."

Things is a low-friction task initiation and momentum app for people who
struggle with activation, avoidance, overwhelm, and rigid scheduling.
It is **not** a habit tracker, **not** a to-do list, **not** a calendar.

The product answers one question:
**"What is one realistic thing I can do right now?"**

## Stack

- **Expo (React Native) + TypeScript** — runs on iOS, Android, and web from one codebase
- **Expo Router** — file-based routing
- **AsyncStorage** — local persistence (Supabase swap planned for later)
- **expo-haptics** — tactile feedback on the reward loop
- **Klim Type Foundry** — Signifier (display), Söhne (sans), Söhne Mono

## Run it

```bash
npm install
npx expo start --web      # browser preview
npx expo start --ios      # iOS simulator
```

The web preview runs on http://localhost:8082 by default.

## Project structure

```
things/
├── app/                 # Expo Router screens (file-based)
│   ├── _layout.tsx      # Root layout, fonts, theme
│   ├── index.tsx        # Today
│   ├── tasks.tsx        # Tasks library
│   ├── rewards.tsx      # Rewards vault
│   ├── progress.tsx     # Progress dashboard
│   ├── start.tsx        # Start Mode
│   ├── voice.tsx        # Voice capture (stubbed)
│   ├── settings.tsx     # Settings + theme picker
│   ├── edit-task.tsx    # Edit task sheet (modal)
│   ├── edit-reward.tsx  # Edit reward sheet (modal)
│   └── onboarding/      # First-run flow
├── components/          # Reusable UI primitives
├── data/                # Mock data and types
├── design/              # Design tokens, themes, typography
├── lib/                 # Store, hooks, utilities
└── assets/fonts/        # Klim trial fonts
```

## Design system

- **Tokens** in `design/tokens.ts` — colors, spacing, borders
- **Typography** in `design/typography.ts` — Klim families + reusable text styles
- **Themes** in `design/themes.ts` — three palette presets (Clay & Sage, Plum & Moss, Rust & Sky)

To swap fonts: replace files in `assets/fonts/`, update the `useFonts` map in `app/_layout.tsx`, and update the family names in `design/typography.ts`.

To add a theme: add an entry to `design/themes.ts` — it'll appear in Settings automatically.

## ⚠️ Font licensing

The fonts in `assets/fonts/` are **Klim Type Foundry trial files** for evaluation only. They cannot be used in production. To ship, purchase a license from [klim.co.nz](https://klim.co.nz) and replace the trial files (filenames matter — keep them identical).

## Status

This is a working prototype, not yet shipped. Built collaboratively with Claude.
