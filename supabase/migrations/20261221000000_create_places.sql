-- Reference data for the app: episodes, places and the clips that connect them.
-- A place can appear in several episodes, so the clip carries the episode and the timestamps.
-- Everything is read-only to the app: only SELECT policies exist, and rows are loaded by the
-- local seed process (see docs/architecture.md), never by the browser.
-- Access is for signed-in users only; new sign-ups are switched off in Supabase Auth settings,
-- so in practice that is the one person whose account was created by hand.

CREATE TABLE public.episodes (
  number int PRIMARY KEY CHECK (number BETWEEN 1 AND 13),
  title text NOT NULL
);

CREATE TABLE public.places (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  country text NOT NULL,
  lat double precision,
  lon double precision,
  location_confidence text NOT NULL DEFAULT 'high' CHECK (location_confidence IN ('high', 'medium', 'low')),
  -- Our own short description of the place. Never quotes from the programme.
  notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((lat IS NULL) = (lon IS NULL))
);

CREATE TABLE public.clips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  place_id uuid NOT NULL REFERENCES public.places(id) ON DELETE CASCADE,
  episode_number int NOT NULL REFERENCES public.episodes(number),
  -- Seconds into the source episode, kept so a clip can be re-cut later.
  start_s int NOT NULL CHECK (start_s >= 0),
  end_s int NOT NULL,
  -- Path of the cut clip inside the private "clips" bucket, e.g. episode-04/place-012.mp4
  storage_path text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (end_s > start_s)
);

CREATE INDEX clips_place_id_idx ON public.clips (place_id);
CREATE INDEX clips_episode_number_idx ON public.clips (episode_number);

ALTER TABLE public.episodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.places ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clips ENABLE ROW LEVEL SECURITY;

CREATE POLICY "signed-in users can read episodes"
  ON public.episodes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "signed-in users can read places"
  ON public.places FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "signed-in users can read clips"
  ON public.clips FOR SELECT
  TO authenticated
  USING (true);

-- Private bucket for the cut clips. Not public: the app asks for a signed URL per clip.
INSERT INTO storage.buckets (id, name, public)
VALUES ('clips', 'clips', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "signed-in users can read clip files"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'clips');
