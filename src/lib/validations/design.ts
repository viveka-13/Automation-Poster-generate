import { z } from 'zod';

export const designSpecificationSchema = z.object({
  content: z.object({
    headline: z.string().describe("The main, most prominent text on the poster"),
    subheadline: z.string().optional().describe("Supporting text below or near the headline"),
    offer: z.string().optional().describe("Specific offer, price, or value proposition (e.g., '50% Off', 'Join Now')"),
    cta: z.string().optional().describe("Call to Action (e.g., 'Visit Website', 'Call Us Today')"),
    body: z.string().optional().describe("Any additional body copy or informational text"),
    features: z.array(z.object({
      title: z.string(),
      description: z.string()
    })).optional().describe("3-4 key benefits/features. Omit if not applicable.")
  }),
  design: z.object({
    purpose: z.string().optional().default("Promotional").describe("The primary goal of the poster"),
    audience: z.string().optional().default("General").describe("The target demographic for this poster"),
    industry: z.string().optional().default("General").describe("The industry this poster belongs to"),
    theme: z.string().optional().default("Modern").describe("The overarching theme"),
    mood: z.string().optional().default("Professional").describe("The emotional tone"),
    visualStyle: z.string().optional().default("Clean").describe("The specific aesthetic style"),
    colorPalette: z.array(z.string()).optional().default([]).describe("Array of hex colors"),
    visualKeywords: z.array(z.string()).optional().default([]).describe("Keywords for searching background images"),
    typographyStyle: z.string().optional().default("Bold Sans-Serif").describe("Font recommendation"),
    composition: z.string().optional().default("Full-bleed hero").describe("Suggested layout structure"),
    informationHierarchy: z.array(z.string()).optional().default([]).describe("Ranked list of elements by visual importance")
  }).default({
    purpose: "Promotional",
    audience: "General",
    industry: "General",
    theme: "Modern",
    mood: "Professional",
    visualStyle: "Clean",
    colorPalette: [],
    visualKeywords: [],
    typographyStyle: "Bold Sans-Serif",
    composition: "Full-bleed hero",
    informationHierarchy: []
  }),
  // NEW FIELDS FOR MULTI-TEMPLATE ARCHITECTURE
  layoutType: z.string().optional().default("corporate-hero").describe("The specific layout template ID to use (e.g., corporate-hero, bold-typography, full-bleed-photo)"),
  templateVariant: z.string().optional().default("A").describe("Variant of the selected template (A, B, C)"),
  enhancedPrompt: z.string().optional().describe("The AI-expanded creative brief based on the user's raw input"),
  
  imageRequirements: z.object({
    needsBackground: z.boolean().optional().default(true).describe("Whether the poster requires a background image"),
    needsCutout: z.boolean().optional().default(false).describe("Whether the poster requires a cutout image"),
    description: z.string().optional().default("Professional relevant background image").describe("Description of the ideal image(s) needed")
  }).default({
    needsBackground: true,
    needsCutout: false,
    description: "Professional relevant background image"
  })
});

export type DesignSpecification = z.infer<typeof designSpecificationSchema>;

export const creativeBriefSchema = z.object({
  campaignObjective: z.string(),
  audience: z.string(),
  headline: z.string(),
  subheadline: z.string().nullable(),
  offer: z.string().nullable(),
  cta: z.string().nullable(),
  visualConcept: z.string(),
  photographyDirection: z.string(),
  compositionDirection: z.string(),
  typographyDirection: z.string(),
  layoutDirection: z.string(),
  imageRequirements: z.string(),
  footerRequirements: z.string(),
  negativePrompt: z.string().nullable(),
});

export type CreativeBrief = z.infer<typeof creativeBriefSchema>;
