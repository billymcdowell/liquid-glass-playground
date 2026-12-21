# Glasshouse

A pocket day-planner PWA for iPhone that puts every component of the [Liquid Glass](https://liquidglass.onemorethink.dev) React library to work. Not a docs clone: a small, coherent app with a lock screen, a day view, an ambient sound and light mixer, trip booking with a boarding pass, a café order flow, settings and a Gallery that jumps to where each component lives.

**Live:** https://billymcdowell.github.io/liquid-glass-playground/ (open it in Safari, then Share, Add to Home Screen)

## What is in it

| Screen | What it does | Components |
| --- | --- | --- |
| Lock | The library's landing-page hero: big clock and title, slide to open. The page leans toward the thumb while you drag, then a ring of colour sweeps out as Today swaps in behind. "Lock" in Settings replays it. | Slide to Confirm, Sweep |
| Today | Weather, agenda and activity rings, a rolling step and water counter, quick actions, notification bell. | Card, Counter, Badge, Action Button, Button, Toast |
| Studio | Scenes (Party sweeps with custom colours), Sound or Light mixer whose sliders live-recolour the sky, room switches. | Button Group, Tabs, Slider, Switch, Sweep |
| Trips | Search destinations (three layers, one slow), passenger name, cabin class, departure date reel, packing list, slide to book, then a glass boarding pass. | Search, Input, Select, Date Reel, Checkbox, Slide to Confirm, Card, Toast, Sweep |
| Café | Size menu, milk dropdown, nutrition popover, basket badge, order confirmation dialog, pay now with a green sweep, allergen and FAQ accordion. | Menu, Dropdown Menu, Popover, Badge, Dialog, Action Button, Accordion, Sweep |
| Gallery | All 21 components by name with a jump to where each is used, plus a few standalone variants. | Button, Card, Badge |
| Settings | Dark mode toggle that turns the theme behind a band of colour (as the docs header does), switches, a select, an About accordion, Lock, reset dialog. | Switch, Select, Accordion, Dialog, Sweep |

The floating bar at the bottom is a Tabs component.

## iOS notes

- Installable: web manifest, 192/512 and maskable icons, 180px apple-touch-icon, `display: standalone`, black-translucent status bar, `viewport-fit=cover` with safe-area insets, no rubber-banding or double-tap zoom, offline via a service worker.
- The sweep needs the View Transitions API (Safari 18+). On older iOS it falls back to an instant swap; the glass controls still work with WebGL2 (Safari 15+). Reduced motion turns the sweep off.

## Develop

```bash
npm ci
npm run dev        # http://localhost:5173/liquid-glass-playground/
npm run build      # type-check then build to dist/
npm run preview
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`. See `AGENTS.md` for the details that bite.

## Credits and licences

- **Liquid Glass** by Bilal Abdullah Gürşen, MIT, https://github.com/bilalgursen/liquid-glass. Its source is vendored in `src/components/liquid-glass/` (as its README asks, copied rather than installed from npm) with two small local patches listed in `AGENTS.md`. The licence is in `LICENSE-liquid-glass` and `src/components/liquid-glass/LICENSE`:

  > MIT License. Copyright (c) 2026 Bilal Abdullah Gürşen. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.

- **Distortion Waves** by Jakub Antalik, MIT, https://libraries.dev/waves. It draws the wave of the sweep (`glass-wave-model.ts`, `glass-wave-renderer.ts`, notice kept in those files).
- The library's behaviour layer is [UI SDK](https://www.npmjs.com/package/@ui-sdk/react) (`0.1.0-beta.13`, pinned exactly) and its icons here are [Hugeicons](https://hugeicons.com) free.
