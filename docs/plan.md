# Grand plan: Toddler UI

A reusable Web Components library that makes web apps look and feel like chunky toddler toys.

## Decisions

- Delivery: Web Components for React, Next.js, and plain HTML.
- Audience: adult apps by default, plus a simpler toddler mode.
- License: MIT.
- Layout: native CSS Grid, mobile first.
- Visual source: toddler toy reference photos for look and feel only. No commercial toy brand names, logos, characters, or copied artwork.

## Product rules

- Adult mode: big toy controls, icon plus short label, full component set.
- Toddler mode: larger targets, fewer choices, icon-first actions, accessible names always present.
- Bright light toy theme by default, with a high-contrast option.
- Optional tap sounds stay off by default.
- Do not disable pinch zoom. Form text stays at least 18px.

## Architecture

- `packages/toddler-ui`: Lit and TypeScript library. Public API is custom elements such as `tui-button`.
- `apps/docs`: docs, kitchen sink, install guides, and example sites.
- `docs/install`: install guides readable without running the docs app.

## Visual system

- Palette: lime, sky, hot pink, cherry red, sunny yellow, orange, purple, teal, cream plastic, white key faces, navy type.
- Shapes: squircles, circles, pills, chunky rounded rectangles, thick rims.
- Depth: plastic key look with press-down motion.
- Type: rounded extra-bold sans, large labels, large body text.
- Touch: about 56 to 64px controls by default, 72 to 88px in toddler mode.

## Modes

- `data-tui-mode="adult"` default.
- `data-tui-mode="toddler"` for larger, simpler UI.
- High contrast and reduced motion supported.

## Grid

- 4 columns on phones, 8 on tablets, 12 on desktop.
- Breakpoints: 600, 840, 1200.
- Safe areas, `viewport-fit=cover`, and `100dvh`.

## Deliverables

- Full standard component set.
- Docs kitchen sink.
- Example sites: portfolio, weather, concert booking, landing, tasks, shop.
- Install guides for every supported stack.

## Out of scope

- npm publish unless requested.
- Real auth, payments, or live concert inventory.
- Commercial toy brands or characters.
- React Native.
