-- Caps the number of accounts so sign-ups can be open to friends without being open to anyone.
-- Raise or remove the limit by editing the number in this function.

CREATE OR REPLACE FUNCTION public.enforce_user_limit()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF (SELECT count(*) FROM auth.users) >= 20 THEN
    RAISE EXCEPTION 'app_full: the app is full for now';
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.enforce_user_limit() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER enforce_user_limit
  BEFORE INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.enforce_user_limit();
