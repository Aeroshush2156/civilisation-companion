-- A short line of artists from the same time, with dates, shown in a work's facts.
-- Additive only: RLS and grants on works are unchanged.
ALTER TABLE public.works ADD COLUMN contemporaries text;
