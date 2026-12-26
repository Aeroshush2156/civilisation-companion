# Civilisation Companion

A phone web app that maps the places filmed in Kenneth Clark's 13-episode *Civilisation* (1969), with a short clip at each place. Built for personal use first.

## Status

Scaffold in place: map, place sheet with full-screen clip player, episode list and episode pages, running on sample data in demo mode. The places list and clips are loaded into Supabase from a local process and are never in this repo.

## What it does

- Each clip player shows an "Excerpt only" note linking to the series on JustWatch for the visitor's country.
- A map of the places filmed in the series, starting on Europe, with markers numbered by episode and a filter by episode.
- Tap a place for its clip (plays full screen) and a button that opens directions in Google Maps.
- "Near me" highlights the closest places.
- An episode list, with each episode's places in order.
- Map markers show how many items a group holds ("3/9" when partly visited), turn green once visited, and a group that cannot be split by zooming opens a list. A filter shows all, visited or not visited items.
- The Facts section links to the work's Wikipedia article, or to a related article (labelled with its name) where the work has none.
- "Explore similar" under Facts suggests places and works beyond the series, each with where to see it now and why; picks that are also in the app link to their clip (episode 9 so far).
- Mark a place as "visited". Ticks are per work, so a painting shown in several clips counts once, and each episode shows how many you have visited.
- Sign-in is open to anyone with a Google account, capped at 20 accounts by a database trigger (`enforce_user_limit`); later sign-ups see "the app is full for now".
- Send feedback from a tab in the app; notes are saved to the database for the owner to read.

## Stack

React 19, Vite, Tailwind v4, shadcn/ui, React Router v7, Supabase (auth, Postgres, storage), Vercel, Vitest. Same setup as Apicius.

## Docs

- `CLAUDE.md`: working rules for Claude Code in this repo
- `CONTRIBUTING.md`: branch, commit and PR workflow

## Run it

```bash
npm install
cp .env.example .env   # optional: add Supabase and Protomaps keys
npm run dev
npm test
```

## Structure

```text
src/        React app (components, pages, hooks, lib with unit-tested logic)
supabase/   migrations and seed template
docs/       architecture, database, design, ADRs
```

- Installable on a phone home screen (web manifest and icon); deployed to Vercel from `main`.
