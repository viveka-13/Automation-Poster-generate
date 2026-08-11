-- ──────────────────────────────────────────
-- Fix: Grant table-level privileges to authenticated role
-- ──────────────────────────────────────────
-- 
-- ROOT CAUSE:
-- The initial migration created RLS policies (row-level filtering)
-- but never granted the `authenticated` role table-level access.
-- PostgreSQL rejects the query at the GRANT layer BEFORE RLS
-- policies are even evaluated.
--
-- RLS stays enabled. User isolation stays intact.
-- These GRANTs only allow the role to reach the table;
-- the existing RLS policies still enforce auth.uid() = user_id.
-- ──────────────────────────────────────────

-- 1. PROFILES
GRANT SELECT, UPDATE
  ON public.profiles
  TO authenticated;

-- 2. BRANDS
GRANT SELECT, INSERT, UPDATE, DELETE
  ON public.brands
  TO authenticated;

-- 3. BRAND ASSETS
GRANT SELECT, INSERT, UPDATE, DELETE
  ON public.brand_assets
  TO authenticated;

-- 4. POSTER JOBS
GRANT SELECT, INSERT, UPDATE, DELETE
  ON public.poster_jobs
  TO authenticated;

-- 5. DESIGN SPECIFICATIONS
GRANT SELECT, INSERT
  ON public.design_specifications
  TO authenticated;

-- 6. POSTER GENERATIONS
GRANT SELECT, INSERT, UPDATE, DELETE
  ON public.poster_generations
  TO authenticated;

-- 7. POSTER VARIANTS
GRANT SELECT, INSERT
  ON public.poster_variants
  TO authenticated;

-- 8. GENERATION ERRORS
GRANT SELECT, INSERT
  ON public.generation_errors
  TO authenticated;
