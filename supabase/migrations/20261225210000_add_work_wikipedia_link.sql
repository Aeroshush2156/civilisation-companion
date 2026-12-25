-- Wikipedia link for a work: the work's own article where there is one ('article'),
-- otherwise a clearly related article such as the building, artist or series ('related').
-- Null where nothing fits. Additive only: RLS and grants on works are unchanged.
ALTER TABLE public.works
  ADD COLUMN wikipedia_url text CHECK (wikipedia_url IS NULL OR wikipedia_url LIKE 'https://en.wikipedia.org/wiki/%'),
  ADD COLUMN wikipedia_title text,
  ADD COLUMN wikipedia_kind text CHECK (wikipedia_kind IN ('article', 'related')),
  ADD CONSTRAINT works_wikipedia_link_set CHECK ((wikipedia_url IS NULL) = (wikipedia_title IS NULL) AND (wikipedia_url IS NULL) = (wikipedia_kind IS NULL));
