# Database

All tables have RLS enabled with SELECT policies for `authenticated` users only and no write policies. Rows are loaded by a local seed process, never by the browser. New sign-ups are disabled in Supabase Auth, so only the one hand-created account can read. Each table also needs an explicit `GRANT SELECT ... TO authenticated` (migration `20261221150000`); RLS policies alone give "permission denied" because new tables are not auto-exposed to the API roles. The seed script also needs the same for `service_role` (migration `20261221160000`).

| Table | Columns | Notes |
|---|---|---|
| `episodes` | `number` (PK, 1 to 13), `title` | Seeded from `supabase/seed.sql` (public titles). |
| `places` | `id` (PK), `name`, `country`, `lat`, `lon`, `location_confidence` (`high`/`medium`/`low`), `notes`, `visit_url`, `visit_kind` (`tickets`/`info`), `created_at` | One row per physical place. `lat` and `lon` are both null when the place is unlocated. `notes` are our own words, never programme quotes. `visit_url` is the official ticket page (or, with no tickets, the official visitor information page); both visit columns are null together, and null means not visitable or not settled. |
| `works` | `id` (PK), `title`, `kind` (`painting`/`sculpture`/`building`/`interior`/`object`/`site`, a garden, square, bridge, street or town), `creator`, `year_started`, `year_completed`, `circa`, `style`, `commissioner`, `medium`, `size`, `museum`, `visiting`, `sources`, `created_at` | Basic facts about the painting, building or object a clip shows. Our own wording; unknown facts are null. `sources` lists what the facts were cross-checked against; empty means unchecked. Several clips can share one work. Read-only to the app. |
| `clips` | `id` (PK), `place_id` (FK), `work_id` (FK, nullable), `episode_number` (FK), `title`, `start_s`, `end_s`, `storage_path`, `created_at` | One row per appearance of a place in an episode. `title` names the work shown (for example a painting and its artist), and is null for plain location shots. `start_s` and `end_s` are seconds in the source episode, kept so a clip can be re-cut. `storage_path` is the cut clip in the `clips` bucket. |
| `visits` | `id` (PK), `user_id` (FK, defaults to the caller), `work_id` (FK, nullable), `clip_id` (FK, nullable), `created_at` | The things a user has visited in real life. Exactly one of `work_id` and `clip_id` is set: the work when the clip shows one, otherwise the clip. One row per user and thing. RLS: users read, insert and delete only their own rows. |

**Storage:** bucket `clips` is private. A SELECT policy on `storage.objects` lets signed-in users read it; the app requests a one-hour signed URL when a clip is played.

Planned: `visits` (a "been there" tick, per user).
