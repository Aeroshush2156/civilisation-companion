-- Allow gardens, squares, bridges, streets and towns as works.
ALTER TABLE public.works DROP CONSTRAINT works_kind_check;
ALTER TABLE public.works ADD CONSTRAINT works_kind_check
  CHECK (kind IN ('painting', 'sculpture', 'building', 'interior', 'object', 'site'));
