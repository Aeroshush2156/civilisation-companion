# Design direction

The app should feel like the series, not like a generic app template. Reference: the *Civilisation* title card (Raphael's *School of Athens* under a flat brown band, "CIVILISATION" in a high-contrast serif with a soft shadow, "A PERSONAL VIEW BY KENNETH CLARK" in small spaced capitals). The reference image is not committed (third-party artwork); keep it locally.

## Avoid ("AI slop")

- Purple/blue gradients, glassmorphism, glowing cards, emoji as icons
- Default Inter-on-white card grids, rounded-everything, pill badges everywhere
- Stock-looking hero sections, generic taglines, decorative gradients with no purpose

## Direction

- **Mood:** a 1969 BBC art-documentary title sequence and a museum catalogue. Calm, warm, serious, a little austere.
- **Palette (starting values, tune by eye):**
  - Title-band brown `#8a6350`, deep green `#1f3a33` (frame behind the card in the reference), parchment/cream `#f1e8d4`, ink `#1d1712`
  - Accents drawn from the painting: terracotta `#b5533c`, ochre/gold `#c79a3b`, muted teal `#4f7f7a`
  - Flat colour fields; no gradients. Use paintings and plates as imagery, not illustration or stock photos.
- **Type:** high-contrast display serif for titles and place names (e.g. Cormorant Garamond, Playfair Display or similar via `@fontsource`), set large with tight tracking. Small spaced capitals for labels and episode names. A quiet readable serif or humanist sans for body text. Never Inter for headings.
- **Layout:** catalogue-plate feel. Generous margins, thin rules, captions under images (episode, place, year), square or lightly rounded corners (at most 4px). Dark mode is the default look (deep green/ink), with parchment text.
- **Map:** muted, desaturated basemap tinted to the palette; markers are small, solid, numbered by episode, not default pins.
- **Motion:** minimal. Slow fades. No bounce or spring effects.
- **Mobile first:** built for a phone in the hand while travelling; large tap targets, one-handed use, clip player front and centre.

## Rules for contributors

- Put palette and fonts in Tailwind theme tokens (`src/index.css`); do not hardcode colours in components.
- Check each new screen against this note before opening a PR.
- Any imagery from the programme or its artwork stays out of git (see CLAUDE.md).

## Clip playback

- Playing a clip takes over the **whole screen** (full-screen player, landscape-friendly), not an inline box in the place sheet. The place sheet shows a poster frame and a play button; closing the player returns to the same place sheet.
- Controls stay minimal: play/pause, a scrubber, close. Use the browser's native full-screen where available (iOS Safari uses its own player).
- The wireframe shows the inline version only, for simplicity.

## Map

- The map opens on Europe, where nearly all the places are; pan and zoom reach the rest.
- Directions go to the Google Maps app by deep link (see `docs/adr/0001-map-and-directions.md`).
