-- New tables are not automatically exposed to the Data API roles, so the RLS SELECT
-- policies alone gave "permission denied". Grant read access to signed-in users only.
GRANT SELECT ON public.episodes TO authenticated;
GRANT SELECT ON public.places TO authenticated;
GRANT SELECT ON public.clips TO authenticated;
