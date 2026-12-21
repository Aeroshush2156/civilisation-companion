# 0001: In-app map with Google Maps deep links

Date: 2026-12-21. Status: accepted.

## Context

The app maps about 80 places from the series and plays a clip at each. Options considered: a saved map inside Google Maps (My Maps or lists), the Google Maps JavaScript API embedded in the app, or our own map with open tiles.

## Decision

- Draw the in-app map with **MapLibre GL and Protomaps tiles**, as Apicius does.
- Give each place an **"Open in Google Maps" deep link** for directions: `https://www.google.com/maps/dir/?api=1&destination=<lat>,<lng>`. No API key, no billing.
- Do not embed the Google Maps JavaScript API.

## Why

- A saved Google map cannot play a clip at a place, cannot carry the series' look, and does not store our data.
- Google's terms forbid caching its tiles, so an embedded Google map cannot work offline. Protomaps tiles can be cached by the PWA.
- MapLibre allows the muted, palette-tinted basemap and numbered episode markers in `docs/design.md`.
- Deep links hand navigation to the Google Maps app, which already does it well.

## Consequences

- Maps keys: only a Protomaps key (`VITE_PROTOMAPS_KEY`), no Google credentials.
- Optional later: export the places list to a My Maps CSV for use on the day. Never commit that file (see CLAUDE.md, Data in git).
- Revisit if Google Places data (opening hours, photos) becomes wanted; that would need the Places API and billing.
