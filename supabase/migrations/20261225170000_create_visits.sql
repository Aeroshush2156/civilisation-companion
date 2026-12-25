-- A visit records that the signed-in user has seen a thing in real life.
-- The thing is the work when the clip shows one (so seeing a church ticks every clip of it),
-- otherwise the clip itself (a plain location shot). Exactly one of the two is set.
-- Per-user table: each user reads and writes only their own rows.

CREATE TABLE public.visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL DEFAULT auth.uid(),
  work_id uuid REFERENCES public.works(id) ON DELETE CASCADE,
  clip_id uuid REFERENCES public.clips(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  CHECK ((work_id IS NOT NULL) <> (clip_id IS NOT NULL))
);

CREATE UNIQUE INDEX visits_user_work_idx ON public.visits (user_id, work_id) WHERE work_id IS NOT NULL;
CREATE UNIQUE INDEX visits_user_clip_idx ON public.visits (user_id, clip_id) WHERE clip_id IS NOT NULL;

ALTER TABLE public.visits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users can read own visits"
  ON public.visits FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "users can insert own visits"
  ON public.visits FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users can delete own visits"
  ON public.visits FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

GRANT SELECT, INSERT, DELETE ON public.visits TO authenticated;
