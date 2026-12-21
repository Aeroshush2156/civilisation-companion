-- A place such as a museum can have many clips; the title says which work or scene a clip shows.
ALTER TABLE public.clips ADD COLUMN title text;
