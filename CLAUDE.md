# Claude Instructions for Civilisation Companion

A phone web app mapping the places filmed in Kenneth Clark's *Civilisation*, with a short clip at each place. Adapted from the Apicius repo rules.

## Starting every session

Every change goes on a dedicated branch, never directly on `main`.

1. Run `git status` and confirm the current branch with the human.
2. If on `main`, create a branch named `prefix/short-slug` (see Branch names) before touching any files.
3. If on a feature branch, make sure it is up to date with `main`.
4. At the end of the session, commit with a conventional message and open a PR when the human asks. Never push to `main`.

## Using AI assistance (Superpowers)

- **Brainstorming and planning**: use Superpowers skills (`superpowers:brainstorming`, `superpowers:writing-plans`) before touching code.
- **Execution**: use normal Claude Code directly, never Superpowers execution skills (`superpowers:executing-plans`, `superpowers:subagent-driven-development`).

## Repo rules

- **Claude may run git and npm** (this differs from Apicius, where the human ran them). Reassess if it causes problems.
- **Never push to main.** All changes go through pull requests.
- **Never force-push or rewrite history** unless the human asks.
- **Test-driven, gradually.** Vitest tests live in `src/tests/` as `<module>.test.js`.
  - Bug fixes: write a failing test that reproduces the bug first, then fix.
  - New logic: pure functions in `src/lib/` get a test before the implementation; pull logic out of components where practical.
  - Not yet: no React component tests, edge function tests, or database/RLS tests unless the human asks.
  - Run `npm test` and report the actual result. Never assume a test passes.
- **No git worktrees.** Work directly on the current branch.
- Run `npm run build` before opening a PR.

## Tech stack

- **React 19** + **Vite**
- **Tailwind v4**: utility classes in JSX
- **shadcn/ui**: components in `src/components/ui/`, use these rather than building from scratch
- **React Router v7** with `BrowserRouter` (clean URLs)
- **Supabase**: auth, Postgres, file storage, edge functions
- **Vercel**: frontend hosting, deployed via GitHub Actions (not the native Git integration)

## CI/CD

- `test.yml`: `npm test` and `npm run build` on every PR to `main` (required check).
- `secret-scan.yml`: gitleaks on PRs and pushes to `main`.
- Planned, modelled on Apicius: frontend preview and production deploys, and migration and function deploys, each split into preview and production files. Update this section and `docs/architecture.md` when they are added.

## Branch names and commit messages

| Prefix | Use for |
|---|---|
| `feature/` | New functionality |
| `fix/` | Bug fixes |
| `chore/` | Config, docs, tooling |

Commit messages use the same prefix and a short lowercase imperative: `feature: add place map`.

## UI design

Follow `docs/design.md`: the look should match the series' title card and branding (warm, serif, catalogue-like), and avoid generic AI-template styling. Use theme tokens, not hardcoded colours.

## Keeping the docs up to date

The README is a short front page; detail belongs in `docs/`.

- `README.md`: a line for each new user-facing feature; project structure only when a top-level folder changes
- `docs/database.md`: table rows when a migration adds or changes a table, column or function
- `docs/architecture.md`: CI, deployment, secrets or security model changes
- `docs/adr/`: a new ADR for any decision that is expensive to reverse

## Security rules

### Environments

- Local `.env` always points at the **preview** Supabase project, never production.
- Production credentials exist only in Vercel (Production scope).
- `.env` stays gitignored. `.env.example` holds only empty placeholders.

### Supabase keys

- The **anon key** (`VITE_SUPABASE_ANON`) is the only Supabase credential the browser sees.
- The **service role key** bypasses RLS: never in frontend code, `.env` or GitHub secrets. It lives only as a Supabase-managed secret inside Edge Functions.

### Migrations

- Every `CREATE TABLE` migration enables RLS and defines explicit policies in the same file. No table without RLS.
- Deny by default; grant only what the feature needs. Define SELECT, INSERT, UPDATE and DELETE policies separately.
- Apply the same schema and policies to preview and production.

Standard pattern for a per-user table:

```sql
CREATE TABLE public.<table_name> (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.<table_name> ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users can read own <table_name>"
  ON public.<table_name> FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "users can insert own <table_name>"
  ON public.<table_name> FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
```

Places reference data is read-only: enable RLS with a SELECT policy and no write policies. Clip files go in a private Storage bucket with no public policy.

### Content safety

- Never render user or model text as HTML (no `dangerouslySetInnerHTML`).
- Treat any model-generated text as untrusted input and clean it in code before storing it.

### Data in git

- Never commit keys, tokens or real personal data, including email addresses.
- **This repo is public. No BBC material ever goes in git**: no clips or video (`*.mp4`, `*.mkv` and any other media), no subtitles or transcripts (`*.srt`, `*.vtt`, transcript text), and no places list or timestamp data that carries quotes from the programme (e.g. `civilisation_places.csv` / `.json` with quote columns).
- All of that lives only in Supabase: clips in a **private** Storage bucket (served by signed URL), places and timestamps in Postgres behind RLS. Seed it with a local script that reads files kept outside the repo; never commit the input files or generated seed SQL containing them.
- Before every commit, check `git status` for media, subtitle, transcript or places files. If one is staged, unstage it and tell the human.
