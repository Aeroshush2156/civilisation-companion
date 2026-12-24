-- A "work" is the painting, building, sculpture or room a clip shows, with basic facts about it.
-- Several clips can show the same work (for example, a church interior filmed in three shots),
-- so facts live here and clips point at them. Clips of plain locations have no work.
-- Facts are our own wording from public sources, never programme quotes. Unknown facts stay null.
-- Read-only to the app, like the other reference tables. Wikipedia link and "explore similar"
-- content will be added as further columns or tables.

CREATE TABLE public.works (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('painting', 'sculpture', 'building', 'interior', 'object')),
  -- Painter, sculptor, architect or maker. Several names are written in one string.
  creator text,
  year_started int,
  year_completed int,
  -- True when the dates are approximate ("c. 1718").
  circa boolean NOT NULL DEFAULT false,
  style text,
  commissioner text,
  -- Paintings and objects
  medium text,
  size text,
  museum text,
  -- Buildings: whether and how you can visit.
  visiting text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (year_started IS NULL OR year_completed IS NULL OR year_started <= year_completed)
);

ALTER TABLE public.clips ADD COLUMN work_id uuid REFERENCES public.works(id) ON DELETE SET NULL;
CREATE INDEX clips_work_id_idx ON public.clips (work_id);

ALTER TABLE public.works ENABLE ROW LEVEL SECURITY;

CREATE POLICY "signed-in users can read works"
  ON public.works FOR SELECT
  TO authenticated
  USING (true);

GRANT SELECT ON public.works TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.works TO service_role;
