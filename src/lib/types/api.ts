/**
 * API request/response types for the application's REST endpoints.
 */

import type { PosterPlatform, SupportedLanguage } from '@/config/constants';
import type { Brand, BrandAsset, PosterJob, PosterGeneration, DesignSpec } from './database';

// ──────────────────────────────────────────
// Generic API Response
// ──────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  per_page: number;
  has_more: boolean;
}

// ──────────────────────────────────────────
// Brand API
// ──────────────────────────────────────────
export interface CreateBrandRequest {
  name: string;
  industry?: string;
  description?: string;
  primary_color?: string;
  secondary_color?: string;
  accent_color?: string;
  fonts?: {
    heading?: string;
    body?: string;
    accent?: string;
  };
  website?: string;
  social_links?: Record<string, string>;
  style_preferences?: Record<string, string>;
  contact_info?: Record<string, string>;
}

export interface UpdateBrandRequest extends Partial<CreateBrandRequest> {
  default_logo_asset_id?: string;
  watermark_asset_id?: string;
}

export type BrandWithLogo = Brand & {
  default_logo?: BrandAsset | null;
};

// ──────────────────────────────────────────
// Poster Generation API
// ──────────────────────────────────────────
export interface GeneratePosterRequest {
  content: string;
  brand_id: string;
  additional_info?: string;
  platform?: PosterPlatform;
  custom_width?: number;
  custom_height?: number;
  num_variations?: number;
  override_logo_file?: File;
  language?: SupportedLanguage;
  product_images?: File[];
}

export interface PosterJobStatus {
  id: string;
  status: string;
  progress_message: string | null;
  progress_percent: number;
  result?: PosterGenerationResult;
}

export interface PosterGenerationResult {
  job: PosterJob;
  generations: PosterGeneration[];
  design_spec: DesignSpec;
}

// ──────────────────────────────────────────
// Asset Upload API
// ──────────────────────────────────────────
export interface UploadAssetRequest {
  brand_id: string;
  type: 'logo' | 'watermark' | 'image' | 'icon';
  set_as_default?: boolean;
}

export interface UploadAssetResponse {
  asset: BrandAsset;
  set_as_default: boolean;
}

// ──────────────────────────────────────────
// Poster History
// ──────────────────────────────────────────
export interface PosterHistoryItem {
  id: string;
  brand_name: string;
  brand_id: string;
  thumbnail_url: string | null;
  final_url: string | null;
  input_content: string;
  platform: string;
  width: number;
  height: number;
  status: string;
  logo_url: string | null;
  created_at: string;
}

// ──────────────────────────────────────────
// n8n Webhook Payloads
// ──────────────────────────────────────────
export interface N8NGeneratePayload {
  job_id: string;
  user_id: string;
  brand: Brand;
  logo_url: string | null;
  content: string;
  additional_info: string | null;
  platform: string;
  width: number;
  height: number;
  num_variations: number;
  language: string;
  callback_url: string;
  product_image_urls: string[];
}

export interface N8NCallbackPayload {
  job_id: string;
  status: 'completed' | 'failed';
  final_urls: string[];
  thumbnail_urls: string[];
  design_spec?: DesignSpec;
  quality_score?: number;
  error?: string;
}
