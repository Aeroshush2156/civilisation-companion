-- The local seed script uses the service role; new tables are not auto-granted to it either.
GRANT SELECT, INSERT, UPDATE, DELETE ON public.episodes, public.places, public.clips TO service_role;
