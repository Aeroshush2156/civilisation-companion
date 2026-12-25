# Architecture

```text
Phone (React PWA)  --loads-->  Vercel (static bundle)
       |  \--map tiles-->  Protomaps
       \--supabase-js-->  Supabase: Auth (Google), Postgres (RLS), Storage (private "clips")

My Mac (never in git): episode mp4 + subtitles -> places list -> ffmpeg clips -> upload + seed SQL
```

See `docs/adr/0001-map-and-directions.md` for the map decision and `docs/design.md` for the look.

## Layers

- **Frontend:** React 19, Vite, Tailwind v4, React Router v7 (`BrowserRouter`). Without Supabase env vars it runs in demo mode with a few sample places (`src/data/demoStops.js`).
- **Supabase:** Auth (Google sign-in, sign-ups disabled), Postgres with RLS, and a private Storage bucket. Preview and production are separate projects; local `.env` points at preview.
- **Vercel:** hosts the static bundle. Security headers and the Content-Security-Policy are in `vercel.json`.

## CI

- `test.yml`: `npm test` and `npm run build` on every PR to `main`. Make it a required check.
- `secret-scan.yml`: gitleaks on PRs and pushes to `main`. Required check.
- `deploy-vercel.yml`: on push to `main`, builds and deploys to Vercel with the CLI. For now the build points at the **preview** Supabase project (the only one with data); switch the `VITE_*` secrets when production Supabase is set up.
- Planned (modelled on Apicius): Vercel preview deploys per PR, and migration deploys, each split into preview and production files.

## Content pipeline (local only)

BBC material never enters git (see CLAUDE.md, Data in git). A local process reads the episode files and subtitles kept outside the repo, cuts short clips with ffmpeg, uploads them to the `clips` bucket and produces seed SQL for `places` and `clips`, which is run in the Supabase SQL editor. The service-role key is never put in `.env` or in GitHub secrets.

## Supabase free tier

This app runs on a separate Supabase account on the free tier (Apicius uses the other account's two free projects), with the preview and production projects both there. Free projects **pause after about a week of inactivity**. Before a trip, or after a quiet spell, open the project in the Supabase dashboard and restore it if it is paused, otherwise the app shows no places and clips fail to load. Free projects also have storage and bandwidth limits, so keep clips short and compressed. Keep a note of which account owns the projects.

## Manual Supabase setup (once per project)

1. Create the project (preview first). Apply `supabase/migrations/` and `supabase/seed.sql`. Apply every file in order, including the grant migration, or the app shows "permission denied for table clips".
2. Auth: enable Google, then turn **off** "Allow new users to sign up". Create your own user first (sign in once before disabling sign-ups, or add the user in the dashboard).
3. Add the site URL and redirect URLs (local dev, Vercel preview and production) under Auth, URL configuration.

## Putting the app on a phone (Vercel setup, once)

1. Create a Vercel project (Chris named it "Civilization Companion"; no Git connection needed, `npx vercel link` does it) and an access token.
2. GitHub repo settings, Secrets and variables, Actions: add `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` (from `.vercel/project.json` after `npx vercel link`, or the project settings), `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON`, `VITE_PROTOMAPS_KEY`.
3. Supabase Auth, URL configuration: add the Vercel address as site URL and redirect URL.
4. Protomaps: add the Vercel address to the key's allowed origins.
5. Run the "Deploy to Vercel" workflow, open the address on the phone, then Share, Add to Home Screen.
