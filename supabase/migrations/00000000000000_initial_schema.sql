-- ──────────────────────────────────────────
-- AI Poster Generator — Initial Schema
-- ──────────────────────────────────────────

-- Enable the uuid-ossp extension for UUID generation (if not already enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ──────────────────────────────────────────
-- 1. PROFILES (Extends auth.users)
-- ──────────────────────────────────────────
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
CREATE POLICY "Users can view own profile" 
  ON public.profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create profile on signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ──────────────────────────────────────────
-- 2. BRANDS
-- ──────────────────────────────────────────
CREATE TABLE public.brands (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  industry TEXT,
  description TEXT,
  primary_color TEXT DEFAULT '#1a1a2e',
  secondary_color TEXT DEFAULT '#16213e',
  accent_color TEXT DEFAULT '#e94560',
  fonts JSONB DEFAULT '{}'::jsonb,
  website TEXT,
  social_links JSONB DEFAULT '{}'::jsonb,
  style_preferences JSONB DEFAULT '{}'::jsonb,
  contact_info JSONB DEFAULT '{}'::jsonb,
  default_logo_asset_id UUID, -- References brand_assets (added below via ALTER)
  watermark_asset_id UUID,    -- References brand_assets
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own brands" 
  ON public.brands FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own brands" 
  ON public.brands FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own brands" 
  ON public.brands FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own brands" 
  ON public.brands FOR DELETE USING (auth.uid() = user_id);

-- ──────────────────────────────────────────
-- 3. BRAND ASSETS (Logos, Images, etc.)
-- ──────────────────────────────────────────
CREATE TABLE public.brand_assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  brand_id UUID NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('logo', 'watermark', 'image', 'icon')),
  file_url TEXT NOT NULL,
  file_name TEXT,
  file_size INTEGER,
  mime_type TEXT,
  width INTEGER,
  height INTEGER,
  metadata JSONB DEFAULT '{}'::jsonb,
  is_default BOOLEAN DEFAULT false,
  version INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Now we can safely add the foreign key to brands
ALTER TABLE public.brands
  ADD CONSTRAINT fk_default_logo FOREIGN KEY (default_logo_asset_id) REFERENCES public.brand_assets(id) ON DELETE SET NULL,
  ADD CONSTRAINT fk_watermark FOREIGN KEY (watermark_asset_id) REFERENCES public.brand_assets(id) ON DELETE SET NULL;

ALTER TABLE public.brand_assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own assets" 
  ON public.brand_assets FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own assets" 
  ON public.brand_assets FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own assets" 
  ON public.brand_assets FOR DELETE USING (auth.uid() = user_id);

-- ──────────────────────────────────────────
-- 4. POSTER JOBS
-- ──────────────────────────────────────────
CREATE TABLE public.poster_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  brand_id UUID REFERENCES public.brands(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'pending' 
    CHECK (status IN ('pending','analyzing','designing','rendering','quality_check','completed','failed')),
  input_content TEXT NOT NULL,
  additional_info TEXT,
  requested_width INTEGER DEFAULT 1080,
  requested_height INTEGER DEFAULT 1350,
  platform TEXT DEFAULT 'instagram_portrait',
  num_variations INTEGER DEFAULT 1,
  override_logo_url TEXT,
  language TEXT DEFAULT 'en',
  progress_message TEXT,
  progress_percent INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.poster_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own poster jobs" 
  ON public.poster_jobs FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own poster jobs" 
  ON public.poster_jobs FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own poster jobs" 
  ON public.poster_jobs FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own poster jobs" 
  ON public.poster_jobs FOR DELETE USING (auth.uid() = user_id);

-- ──────────────────────────────────────────
-- 5. DESIGN SPECIFICATIONS
-- ──────────────────────────────────────────
CREATE TABLE public.design_specifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  poster_job_id UUID NOT NULL REFERENCES public.poster_jobs(id) ON DELETE CASCADE,
  specification JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.design_specifications ENABLE ROW LEVEL SECURITY;

-- Using a JOIN to check owner via poster_jobs
CREATE POLICY "Users can view own design specs" 
  ON public.design_specifications FOR SELECT 
  USING (EXISTS (SELECT 1 FROM public.poster_jobs WHERE id = poster_job_id AND user_id = auth.uid()));

CREATE POLICY "Users can insert own design specs" 
  ON public.design_specifications FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM public.poster_jobs WHERE id = poster_job_id AND user_id = auth.uid()));

-- ──────────────────────────────────────────
-- 6. POSTER GENERATIONS (Rendered Outputs)
-- ──────────────────────────────────────────
CREATE TABLE public.poster_generations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  poster_job_id UUID NOT NULL REFERENCES public.poster_jobs(id) ON DELETE CASCADE,
  design_spec_id UUID REFERENCES public.design_specifications(id) ON DELETE SET NULL,
  logo_asset_id UUID REFERENCES public.brand_assets(id) ON DELETE SET NULL,
  selected_images JSONB DEFAULT '[]'::jsonb,
  rendering_data JSONB DEFAULT '{}'::jsonb,
  final_url TEXT,
  thumbnail_url TEXT,
  format TEXT DEFAULT 'png',
  width INTEGER,
  height INTEGER,
  quality_score REAL,
  quality_checks JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.poster_generations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own poster generations" 
  ON public.poster_generations FOR SELECT 
  USING (EXISTS (SELECT 1 FROM public.poster_jobs WHERE id = poster_job_id AND user_id = auth.uid()));

CREATE POLICY "Users can insert own poster generations" 
  ON public.poster_generations FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM public.poster_jobs WHERE id = poster_job_id AND user_id = auth.uid()));

CREATE POLICY "Users can update own poster generations" 
  ON public.poster_generations FOR UPDATE 
  USING (EXISTS (SELECT 1 FROM public.poster_jobs WHERE id = poster_job_id AND user_id = auth.uid()));

CREATE POLICY "Users can delete own poster generations" 
  ON public.poster_generations FOR DELETE 
  USING (EXISTS (SELECT 1 FROM public.poster_jobs WHERE id = poster_job_id AND user_id = auth.uid()));

-- ──────────────────────────────────────────
-- 7. POSTER VARIANTS
-- ──────────────────────────────────────────
CREATE TABLE public.poster_variants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  poster_generation_id UUID NOT NULL REFERENCES public.poster_generations(id) ON DELETE CASCADE,
  variation_name TEXT NOT NULL,
  variation_style TEXT,
  final_url TEXT,
  thumbnail_url TEXT,
  rendering_data JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.poster_variants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own poster variants" 
  ON public.poster_variants FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM public.poster_generations pg
    JOIN public.poster_jobs pj ON pg.poster_job_id = pj.id
    WHERE pg.id = poster_generation_id AND pj.user_id = auth.uid()
  ));

CREATE POLICY "Users can insert own poster variants" 
  ON public.poster_variants FOR INSERT 
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.poster_generations pg
    JOIN public.poster_jobs pj ON pg.poster_job_id = pj.id
    WHERE pg.id = poster_generation_id AND pj.user_id = auth.uid()
  ));

-- ──────────────────────────────────────────
-- 8. GENERATION ERRORS
-- ──────────────────────────────────────────
CREATE TABLE public.generation_errors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  poster_job_id UUID NOT NULL REFERENCES public.poster_jobs(id) ON DELETE CASCADE,
  stage TEXT NOT NULL,
  error_message TEXT,
  error_details JSONB DEFAULT '{}'::jsonb,
  retry_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.generation_errors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own errors" 
  ON public.generation_errors FOR SELECT 
  USING (EXISTS (SELECT 1 FROM public.poster_jobs WHERE id = poster_job_id AND user_id = auth.uid()));

CREATE POLICY "Users can insert own errors" 
  ON public.generation_errors FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM public.poster_jobs WHERE id = poster_job_id AND user_id = auth.uid()));

-- ──────────────────────────────────────────
-- STORAGE BUCKETS (If using Supabase Storage)
-- ──────────────────────────────────────────
-- Note: These run against the storage schema, ensure it exists
INSERT INTO storage.buckets (id, name, public) 
VALUES 
  ('brand-assets', 'brand-assets', true),
  ('posters', 'posters', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies: Brand Assets
CREATE POLICY "Brand assets are publicly accessible"
  ON storage.objects FOR SELECT
  USING ( bucket_id = 'brand-assets' );

CREATE POLICY "Users can upload brand assets"
  ON storage.objects FOR INSERT
  WITH CHECK ( bucket_id = 'brand-assets' AND auth.uid() = owner );

CREATE POLICY "Users can update own brand assets"
  ON storage.objects FOR UPDATE
  USING ( bucket_id = 'brand-assets' AND auth.uid() = owner );

CREATE POLICY "Users can delete own brand assets"
  ON storage.objects FOR DELETE
  USING ( bucket_id = 'brand-assets' AND auth.uid() = owner );

-- Storage Policies: Posters
CREATE POLICY "Posters are publicly accessible"
  ON storage.objects FOR SELECT
  USING ( bucket_id = 'posters' );

CREATE POLICY "Users can upload posters"
  ON storage.objects FOR INSERT
  WITH CHECK ( bucket_id = 'posters' AND auth.uid() = owner );

CREATE POLICY "Users can delete own posters"
  ON storage.objects FOR DELETE
  USING ( bucket_id = 'posters' AND auth.uid() = owner );

-- Create helpful trigger to set updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger AS $$
BEGIN
   NEW.updated_at = now(); 
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_brands_updated_at
  BEFORE UPDATE ON public.brands FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_poster_jobs_updated_at
  BEFORE UPDATE ON public.poster_jobs FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
