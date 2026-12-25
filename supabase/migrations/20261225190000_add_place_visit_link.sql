-- Official link for visiting a place: the ticket page where tickets exist, otherwise the
-- official visitor information page. Null for places that can't be visited.
-- Additive only: existing rows are untouched and RLS is unchanged (places stays read-only).
ALTER TABLE public.places
  ADD COLUMN visit_url text CHECK (visit_url IS NULL OR visit_url LIKE 'https://%'),
  ADD COLUMN visit_kind text CHECK (visit_kind IN ('tickets', 'info')),
  ADD CONSTRAINT places_visit_link_pair CHECK ((visit_url IS NULL) = (visit_kind IS NULL));
