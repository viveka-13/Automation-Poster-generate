/* eslint-disable @next/next/no-img-element */
/**
 * Shared render components for poster templates.
 * All components use inline styles for Satori compatibility.
 * Every visible node MUST have `display: "flex"`.
 */

// ─── Proportional Sizing ───────────────────────────────
export function px(base: number, ratio: number): number {
  return Math.round(base * ratio);
}

// ─── Color Utilities ───────────────────────────────────
export function contrastText(bg: string): string {
  const c = bg.replace("#", "");
  const num = parseInt(
    c.length === 3 ? c.split("").map((ch) => ch + ch).join("") : c,
    16
  );
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.5 ? "#111111" : "#ffffff";
}

export function hexToRgba(hex: string, alpha: number): string {
  const c = hex.replace("#", "");
  const num = parseInt(
    c.length === 3 ? c.split("").map((ch) => ch + ch).join("") : c,
    16
  );
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  return `rgba(${r},${g},${b},${alpha})`;
}

export function darken(hex: string, amount: number): string {
  const c = hex.replace("#", "");
  const num = parseInt(c.length === 3 ? c.split("").map((ch) => ch + ch).join("") : c, 16);
  const r = Math.max(0, Math.round(((num >> 16) & 0xff) * (1 - amount)));
  const g = Math.max(0, Math.round(((num >> 8) & 0xff) * (1 - amount)));
  const b = Math.max(0, Math.round((num & 0xff) * (1 - amount)));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

export function lighten(hex: string, amount: number): string {
  const c = hex.replace("#", "");
  const num = parseInt(c.length === 3 ? c.split("").map((ch) => ch + ch).join("") : c, 16);
  const r = Math.min(255, Math.round(((num >> 16) & 0xff) + (255 - ((num >> 16) & 0xff)) * amount));
  const g = Math.min(255, Math.round(((num >> 8) & 0xff) + (255 - ((num >> 8) & 0xff)) * amount));
  const b = Math.min(255, Math.round((num & 0xff) + (255 - (num & 0xff)) * amount));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

// ─── Text Truncation ───────────────────────────────────
export function truncate(text: string | undefined, maxLen: number): string {
  if (!text) return "";
  // The user requested NO TRUNCATED TEXT with ellipses ("...").
  // We now rely on the Master Prompt to enforce strict character limits,
  // and dynamicFontSize to scale text down if it's slightly long.
  return text;
}

// ─── Brand Input Interface ─────────────────────────────
export interface BrandInfo {
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  website?: string;
  phone?: string;
  email?: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

// ─── Dynamic Font Sizing ───────────────────────────────
/**
 * Scale a base font size down if the text is longer than expectedLen.
 * Returns the font size clamped to [minFontSize, baseFontSize].
 */
export function dynamicFontSize(
  baseFontSize: number,
  text: string | undefined,
  expectedLen: number,
  minFontSize?: number,
): number {
  if (!text) return baseFontSize;
  const len = text.length;
  if (len <= expectedLen) return baseFontSize;
  const scale = expectedLen / len;
  const floor = minFontSize ?? Math.round(baseFontSize * 0.55);
  return Math.max(floor, Math.round(baseFontSize * scale));
}

/**
 * Returns a safe number of features that can fit in the given height,
 * assuming each feature row takes approximately `rowHeight` pixels.
 */
export function fitFeatures(
  features: FeatureItem[] | undefined,
  maxByTemplate: number,
  availableH?: number,
  rowHeight?: number,
): FeatureItem[] {
  if (!features || features.length === 0) return [];
  const max = availableH && rowHeight
    ? Math.min(maxByTemplate, Math.floor(availableH / rowHeight))
    : maxByTemplate;
  return features.slice(0, Math.max(1, max));
}

/**
 * Truncate text to a maximum word count for punchy poster copy.
 */
export function clampWords(text: string | undefined, maxWords: number): string {
  if (!text) return "";
  const words = text.split(/\s+/);
  if (words.length <= maxWords) return text;
  // Return the full string to avoid truncated text/ellipses.
  return text;
}
