# Contributing

All changes go through pull requests. Nothing is pushed directly to `main`.

## Branches and commits

| Prefix | Use for |
|---|---|
| `feature/` | New functionality |
| `fix/` | Bug fixes |
| `chore/` | Config, docs, tooling |

Branch: `prefix/short-slug` (e.g. `feature/place-map`). Commit messages use the same prefix and a short lowercase imperative: `feature: add place map`.

## Workflow

1. Update `main`, then create a branch from it.
2. Make changes, run `npm test` and `npm run build`. Local setup: `npm install`, copy `.env.example` to `.env`, `npm run dev` (http://localhost:5173). Without Supabase values the app runs in demo mode.
3. Commit, push the branch, open a PR to `main`.
4. Wait for checks (tests, secret scan, and the preview deploy once it exists) to go green.
5. Squash and merge. The branch must be up to date with `main` first.

## Environments

- Local `.env` points at the **preview** Supabase project, never production.
- Production credentials live only in Vercel (Production scope).
- Secrets for GitHub Actions go in repo Settings, Secrets and variables, Actions. Never in code.

## CI

`test.yml` (tests and build), `secret-scan.yml` (gitleaks) and Dependabot. Vercel and Supabase deploy workflows, modelled on Apicius, are still to be added.
