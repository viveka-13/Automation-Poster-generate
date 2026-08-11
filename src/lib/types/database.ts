/**
 * Database entity types — mirror the Supabase/PostgreSQL schema.
 * These represent rows as they exist in the database.
 */

// ──────────────────────────────────────────
// Profile (extends Supabase auth.users)
// ──────────────────────────────────────────
export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

// ──────────────────────────────────────────
// Brand
// ──────────────────────────────────────────
export interface Brand {
  id: string;
  user_id: string;
  name: string;
  industry: string | null;
  description: string | null;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  fonts: BrandFonts;
  website: string | null;
  social_links: SocialLinks;
  style_preferences: StylePreferences;
  contact_info: ContactInfo;
  default_logo_asset_id: string | null;
  watermark_asset_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface BrandFonts {
  heading?: string;
  body?: string;
  accent?: string;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  youtube?: string;
  linkedin?: string;
  whatsapp?: string;
  [key: string]: string | undefined;
}

export interface StylePreferences {
  visual_style?: string;
  mood?: string;
  design_direction?: string;
  [key: string]: string | undefined;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  address?: string;
  [key: string]: string | undefined;
}

// ──────────────────────────────────────────
// Brand Asset (logos, watermarks, images)
// ──────────────────────────────────────────
export interface BrandAsset {
  id: string;
  brand_id: string;
  user_id: string;
  type: 'logo' | 'watermark' | 'image' | 'icon';
  file_url: string;
  file_name: string | null;
  file_size: number | null;
  mime_type: string | null;
  width: number | null;
  height: number | null;
  metadata: Record<string, unknown>;
  is_default: boolean;
  version: number;
  created_at: string;
}

// ──────────────────────────────────────────
// Poster Job
// ──────────────────────────────────────────
export interface PosterJob {
  id: string;
  user_id: string;
  brand_id: string | null;
  status: import('@/config/constants').PosterStatus;
  input_content: string;
  additional_info: string | null;
  requested_width: number;
  requested_height: number;
  platform: string;
  num_variations: number;
  override_logo_url: string | null;
  language: string;
  progress_message: string | null;
  progress_percent: number;
  created_at: string;
  updated_at: string;
}

// ──────────────────────────────────────────
// Design Specification (AI-generated)
// ──────────────────────────────────────────
export interface DesignSpecification {
  id: string;
  poster_job_id: string;
  specification: DesignSpec;
  created_at: string;
}

export interface DesignSpec {
  purpose: string;
  audience: string;
  industry: string;
  theme: string;
  visual_style: string;
  mood: string;
  color_palette: string[];
  visual_keywords: string[];
  headline: string;
  subheadline: string;
  offer: string;
  cta: string;
  layout_type: string;
  image_requirements: ImageRequirement[];
  typography_style: string;
  composition: string;
  priority_information: string[];
  additional_text: Record<string, string>;
  decorative_elements: string[];
  background_style: string;
}

export interface ImageRequirement {
  description: string;
  role: 'background' | 'hero' | 'product' | 'accent' | 'icon';
  keywords: string[];
  preferred_orientation: 'landscape' | 'portrait' | 'square';
}

// ──────────────────────────────────────────
// Poster Generation (rendered output)
// ──────────────────────────────────────────
export interface PosterGeneration {
  id: string;
  poster_job_id: string;
  design_spec_id: string | null;
  logo_asset_id: string | null;
  selected_images: SelectedImage[];
  rendering_data: Record<string, unknown>;
  final_url: string | null;
  thumbnail_url: string | null;
  format: string;
  width: number | null;
  height: number | null;
  quality_score: number | null;
  quality_checks: QualityCheckResult;
  created_at: string;
}

export interface SelectedImage {
  url: string;
  source: 'pexels' | 'ai_generated' | 'user_uploaded';
  photographer?: string;
  pexels_id?: number;
  role: string;
}

export interface QualityCheckResult {
  overall_score: number;
  checks: QualityCheck[];
  passed: boolean;
}

export interface QualityCheck {
  name: string;
  passed: boolean;
  score: number;
  message: string;
}

// ──────────────────────────────────────────
// Poster Variant
// ──────────────────────────────────────────
export interface PosterVariant {
  id: string;
  poster_generation_id: string;
  variation_name: string;
  variation_style: string | null;
  final_url: string | null;
  thumbnail_url: string | null;
  rendering_data: Record<string, unknown>;
  created_at: string;
}

// ──────────────────────────────────────────
// Generation Error (audit log)
// ──────────────────────────────────────────
export interface GenerationError {
  id: string;
  poster_job_id: string;
  stage: string;
  error_message: string | null;
  error_details: Record<string, unknown>;
  retry_count: number;
  created_at: string;
}
