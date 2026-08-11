/**
 * Zod validation schemas for API request payloads.
 * Used in API routes to validate incoming data before processing.
 */

import { z } from 'zod';
import { POSTER_SIZES, ASSET_TYPES, SUPPORTED_LANGUAGES } from '@/config/constants';

// ──────────────────────────────────────────
// Brand Schemas
// ──────────────────────────────────────────
export const createBrandSchema = z.object({
  name: z.string().min(1, 'Brand name is required').max(100),
  industry: z.string().max(100).optional(),
  description: z.string().max(1000).optional(),
  primary_color: z
    .string()
    .regex(/^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/, 'Invalid hex color')
    .default('#1a1a2e'),
  secondary_color: z
    .string()
    .regex(/^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/, 'Invalid hex color')
    .default('#16213e'),
  accent_color: z
    .string()
    .regex(/^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/, 'Invalid hex color')
    .default('#e94560'),
  fonts: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      accent: z.string().optional(),
    })
    .optional(),
  website: z.string().url().or(z.literal('')).optional(),
  social_links: z.record(z.string(), z.string()).optional(),
  style_preferences: z.record(z.string(), z.string()).optional(),
  contact_info: z.record(z.string(), z.string()).optional(),
});

export const updateBrandSchema = createBrandSchema.partial().extend({
  default_logo_asset_id: z.string().uuid().optional(),
  watermark_asset_id: z.string().uuid().optional(),
});

// ──────────────────────────────────────────
// Poster Generation Schema
// ──────────────────────────────────────────
const platformKeys = Object.keys(POSTER_SIZES) as [string, ...string[]];

export const generatePosterSchema = z.object({
  content: z.string().min(10, 'Poster content must be at least 10 characters').max(5000),
  brand_id: z.string().uuid('Invalid brand ID'),
  additional_info: z.string().max(2000).optional(),
  platform: z.enum(platformKeys).default('instagram_portrait'),
  custom_width: z.number().int().min(200).max(5000).optional(),
  custom_height: z.number().int().min(200).max(5000).optional(),
  num_variations: z.number().int().min(1).max(5).default(1),
  language: z.enum(SUPPORTED_LANGUAGES).default('en'),
});

// ──────────────────────────────────────────
// Asset Upload Schema
// ──────────────────────────────────────────
export const uploadAssetSchema = z.object({
  brand_id: z.string().uuid('Invalid brand ID'),
  type: z.enum(ASSET_TYPES),
  set_as_default: z.boolean().default(false),
});

// ──────────────────────────────────────────
// n8n Callback Schema
// ──────────────────────────────────────────
export const n8nCallbackSchema = z.object({
  job_id: z.string().uuid(),
  status: z.enum(['completed', 'failed']),
  final_urls: z.array(z.string().url()).optional().default([]),
  thumbnail_urls: z.array(z.string().url()).optional().default([]),
  design_spec: z.record(z.string(), z.unknown()).optional(),
  quality_score: z.number().min(0).max(100).optional(),
  error: z.string().optional(),
});

// ──────────────────────────────────────────
// Design Specification Schema (AI output validation)
// ──────────────────────────────────────────
export const designSpecSchema = z.object({
  purpose: z.string(),
  audience: z.string(),
  industry: z.string(),
  theme: z.string(),
  visual_style: z.string(),
  mood: z.string(),
  color_palette: z.array(z.string()),
  visual_keywords: z.array(z.string()),
  headline: z.string(),
  subheadline: z.string().default(''),
  offer: z.string().default(''),
  cta: z.string().default(''),
  layout_type: z.string(),
  image_requirements: z.array(
    z.object({
      description: z.string(),
      role: z.enum(['background', 'hero', 'product', 'accent', 'icon']),
      keywords: z.array(z.string()),
      preferred_orientation: z.enum(['landscape', 'portrait', 'square']),
    })
  ),
  typography_style: z.string(),
  composition: z.string(),
  priority_information: z.array(z.string()),
  additional_text: z.record(z.string(), z.string()).default({}),
  decorative_elements: z.array(z.string()).default([]),
  background_style: z.string().default('image'),
});

export type CreateBrandInput = z.infer<typeof createBrandSchema>;
export type UpdateBrandInput = z.infer<typeof updateBrandSchema>;
export type GeneratePosterInput = z.infer<typeof generatePosterSchema>;
export type UploadAssetInput = z.infer<typeof uploadAssetSchema>;
export type N8NCallbackInput = z.infer<typeof n8nCallbackSchema>;
export type DesignSpecInput = z.infer<typeof designSpecSchema>;
