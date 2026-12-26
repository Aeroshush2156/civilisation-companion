-- Feedback from invited friends. Write-only for users: they can send a note but not read anyone's
-- (including their own); the owner reads it in the Supabase dashboard.

CREATE TABLE public.feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL DEFAULT auth.uid(),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
  page text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users can insert own feedback"
  ON public.feedback FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

GRANT INSERT ON public.feedback TO authenticated;
