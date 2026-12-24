-- Which sources a work's facts were cross-checked against (for example 'V&A', 'UNESCO', 'Wikipedia').
-- An empty list means the facts have not been checked yet.
ALTER TABLE public.works ADD COLUMN sources text[] NOT NULL DEFAULT '{}';
