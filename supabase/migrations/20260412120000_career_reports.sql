-- career_reports: metadata for generated career PDFs
-- RLS: users can insert/select their own rows; service role for admin if needed

CREATE TABLE IF NOT EXISTS public.career_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  career_match text NOT NULL,
  generated_at timestamptz NOT NULL DEFAULT now(),
  pdf_url text
);

CREATE INDEX IF NOT EXISTS career_reports_user_id_generated_at_idx
  ON public.career_reports (user_id, generated_at DESC);

ALTER TABLE public.career_reports ENABLE ROW LEVEL SECURITY;

-- RLS policies: authenticated users own their rows
CREATE POLICY career_reports_select_own
  ON public.career_reports
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY career_reports_insert_own
  ON public.career_reports
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Optional: allow users to update/delete own metadata (e.g. re-download tracking)
CREATE POLICY career_reports_update_own
  ON public.career_reports
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
