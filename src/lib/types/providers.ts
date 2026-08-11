/**
 * Provider interfaces — abstractions over external services.
 * These ensure the system is not tightly coupled to any single provider.
 */

import type { DesignSpec, ImageRequirement, SelectedImage, QualityCheckResult } from './database';

// ──────────────────────────────────────────
// AI Provider
// ──────────────────────────────────────────
export interface ContentAnalysisInput {
  content: string;
  brand_name?: string;
  brand_industry?: string;
  brand_description?: string;
  brand_colors?: {
    primary: string;
    secondary: string;
    accent: string;
  };
  brand_style_preferences?: Record<string, string>;
  additional_info?: string;
  target_platform?: string;
  target_dimensions?: { width: number; height: number };
  language?: string;
  num_variations?: number;
}

export interface AIProvider {
  /** Analyze user content and produce a structured design specification. */
  analyzeContent(input: ContentAnalysisInput): Promise<DesignSpec>;

  /** Generate a design variation with a different style. */
  generateVariation(baseSpec: DesignSpec, style: string): Promise<DesignSpec>;

  /** Generate multiple distinct design specifications. */
  generateMultipleSpecs(
    input: ContentAnalysisInput,
    count: number
  ): Promise<DesignSpec[]>;

  /** Get the provider name for logging/debugging. */
  readonly name: string;
}

// ──────────────────────────────────────────
// Image Search Provider
// ──────────────────────────────────────────
export interface ImageSearchResult {
  id: string | number;
  url: string;
  thumbnail_url: string;
  width: number;
  height: number;
  photographer?: string;
  source: string;
  alt?: string;
}

export interface ImageSearchOptions {
  query: string;
  orientation?: 'landscape' | 'portrait' | 'square';
  size?: 'small' | 'medium' | 'large';
  per_page?: number;
  page?: number;
  color?: string;
}

export interface ImageSearchProvider {
  /** Search for images matching a query. */
  search(options: ImageSearchOptions): Promise<ImageSearchResult[]>;

  /** Search with multiple queries and deduplicate results. */
  multiSearch(queries: string[], options?: Omit<ImageSearchOptions, 'query'>): Promise<ImageSearchResult[]>;

  /** Get the provider name. */
  readonly name: string;
}

// ──────────────────────────────────────────
// Image Generation Provider
// ──────────────────────────────────────────
export interface ImageGenerationOptions {
  prompt: string;
  width?: number;
  height?: number;
  style?: string;
  negative_prompt?: string;
}

export interface GeneratedImage {
  url: string;
  width: number;
  height: number;
}

export interface ImageGenerationProvider {
  /** Generate an image from a text prompt. */
  generate(options: ImageGenerationOptions): Promise<GeneratedImage>;

  /** Get the provider name. */
  readonly name: string;
}

// ──────────────────────────────────────────
// Storage Provider
// ──────────────────────────────────────────
export interface StorageUploadOptions {
  bucket: string;
  path: string;
  file: Buffer | Blob | File;
  contentType?: string;
  upsert?: boolean;
}

export interface StorageProvider {
  /** Upload a file to storage. */
  upload(options: StorageUploadOptions): Promise<{ url: string; path: string }>;

  /** Get a public URL for a stored file. */
  getPublicUrl(bucket: string, path: string): string;

  /** Delete a file from storage. */
  delete(bucket: string, path: string): Promise<void>;

  /** Get the provider name. */
  readonly name: string;
}

// ──────────────────────────────────────────
// Rendering Provider
// ──────────────────────────────────────────
export interface RenderingInput {
  designSpec: DesignSpec;
  width: number;
  height: number;
  logoUrl?: string;
  images: SelectedImage[];
  brandColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  fonts?: {
    heading?: string;
    body?: string;
  };
}

export interface RenderingOutput {
  imageBuffer: Buffer;
  format: 'png' | 'jpg' | 'pdf';
  width: number;
  height: number;
}

export interface RenderingProvider {
  /** Render a poster from a design specification. */
  render(input: RenderingInput): Promise<RenderingOutput>;

  /** Get the provider name. */
  readonly name: string;
}

// ──────────────────────────────────────────
// Quality Check Provider
// ──────────────────────────────────────────
export interface QualityCheckInput {
  designSpec: DesignSpec;
  renderedImageUrl?: string;
  renderedImageBuffer?: Buffer;
  width: number;
  height: number;
  expectedTexts: string[];
  hasLogo: boolean;
}

export interface QualityCheckProvider {
  /** Run quality checks on a rendered poster. */
  check(input: QualityCheckInput): Promise<QualityCheckResult>;

  /** Get the provider name. */
  readonly name: string;
}
