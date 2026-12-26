-- "Explore similar": suggestions of other works worth seeking out, shown under a work's facts.
-- Mostly places and works outside the series; in_app_work_id points at a work that is already in
-- the app so the sheet can jump to it. Our own wording, one line on why and where to see it.
-- Read-only to the app. Additive: nothing existing changes.
CREATE TABLE public.work_suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  work_id uuid NOT NULL REFERENCES public.works(id) ON DELETE CASCADE,
  position int NOT NULL DEFAULT 0,
  title text NOT NULL,
  -- Artist, architect or maker, when worth naming.
  creator text,
  -- Where it can be seen now, e.g. "Wallace Collection, London".
  location text NOT NULL,
  -- One line on why it is worth seeking out.
  why text NOT NULL,
  wikipedia_url text CHECK (wikipedia_url IS NULL OR wikipedia_url LIKE 'https://en.wikipedia.org/wiki/%'),
  wikipedia_title text,
  in_app_work_id uuid REFERENCES public.works(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((wikipedia_url IS NULL) = (wikipedia_title IS NULL))
);
CREATE INDEX work_suggestions_work_id_idx ON public.work_suggestions (work_id, position);

ALTER TABLE public.work_suggestions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "signed-in users can read work suggestions"
  ON public.work_suggestions FOR SELECT
  TO authenticated
  USING (true);

GRANT SELECT ON public.work_suggestions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.work_suggestions TO service_role;
