/**
 * Poster dimension presets for common platforms.
 */
export const POSTER_SIZES = {
  instagram_portrait: { width: 1080, height: 1350, label: 'Instagram Portrait' },
  instagram_square: { width: 1080, height: 1080, label: 'Instagram Square' },
  instagram_story: { width: 1080, height: 1920, label: 'Instagram Story' },
  whatsapp: { width: 1080, height: 1080, label: 'WhatsApp' },
  youtube_thumbnail: { width: 1280, height: 720, label: 'YouTube Thumbnail' },
  a4_portrait: { width: 2480, height: 3508, label: 'A4 Portrait (300 DPI)' },
  custom: { width: 1080, height: 1080, label: 'Custom' },
} as const;

export type PosterPlatform = keyof typeof POSTER_SIZES;

export const POSTER_PLATFORMS: { value: PosterPlatform; label: string }[] = Object.entries(
  POSTER_SIZES
).map(([key, val]) => ({
  value: key as PosterPlatform,
  label: val.label,
}));

/**
 * Supported poster generation statuses.
 */
export const POSTER_STATUS = [
  'pending',
  'analyzing',
  'designing',
  'rendering',
  'quality_check',
  'completed',
  'failed',
] as const;

export type PosterStatus = (typeof POSTER_STATUS)[number];

/**
 * Supported brand asset types.
 */
export const ASSET_TYPES = ['logo', 'watermark', 'image', 'icon'] as const;
export type AssetType = (typeof ASSET_TYPES)[number];

/**
 * Supported languages for poster text.
 */
export const SUPPORTED_LANGUAGES = ['en', 'te'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

/**
 * Maximum file sizes for uploads (in bytes).
 */
export const UPLOAD_LIMITS = {
  logo: 5 * 1024 * 1024, // 5 MB
  image: 10 * 1024 * 1024, // 10 MB
  watermark: 2 * 1024 * 1024, // 2 MB
} as const;

/**
 * Accepted MIME types for logo uploads.
 */
export const ACCEPTED_LOGO_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/svg+xml',
] as const;

/**
 * Accepted MIME types for image uploads.
 */
export const ACCEPTED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
] as const;
