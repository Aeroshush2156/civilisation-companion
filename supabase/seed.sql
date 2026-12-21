-- Seed template. Safe to commit: it holds only the 13 public episode titles.
-- The places and clips are NOT in git (see CLAUDE.md, Data in git). A local script generates
-- the INSERTs for them from files kept outside the repo; run its output in the Supabase SQL editor.

INSERT INTO public.episodes (number, title) VALUES
  (1, 'The Skin of Our Teeth'),
  (2, 'The Great Thaw'),
  (3, 'Romance and Reality'),
  (4, 'Man: The Measure of All Things'),
  (5, 'The Hero as Artist'),
  (6, 'Protest and Communication'),
  (7, 'Grandeur and Obedience'),
  (8, 'The Light of Experience'),
  (9, 'The Pursuit of Happiness'),
  (10, 'The Smile of Reason'),
  (11, 'The Worship of Nature'),
  (12, 'The Fallacies of Hope'),
  (13, 'Heroic Materialism')
ON CONFLICT (number) DO UPDATE SET title = EXCLUDED.title;
