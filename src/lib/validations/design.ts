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
    purpose: z.string().describe("The primary goal of the poster (e.g., 'Promote a sale', 'Announce an event')"),
    audience: z.string().describe("The target demographic for this poster"),
    industry: z.string().describe("The industry this poster belongs to"),
    theme: z.string().describe("The overarching theme (e.g., 'Modern Minimalist', 'Retro', 'Corporate')"),
    mood: z.string().describe("The emotional tone (e.g., 'Exciting', 'Trustworthy', 'Playful')"),
    visualStyle: z.string().describe("The specific aesthetic style"),
    colorPalette: z.array(z.string()).describe("Array of hex colors or color names to use if brand colors are not sufficient"),
    visualKeywords: z.array(z.string()).describe("Keywords for searching or generating background images/assets"),
    typographyStyle: z.string().describe("Recommendation for fonts (e.g., 'Bold Sans-Serif', 'Elegant Serif')"),
    composition: z.string().describe("Suggested layout structure (e.g., 'Centered text over full-bleed image', 'Split screen')"),
    informationHierarchy: z.array(z.string()).describe("Ranked list of elements by visual importance (e.g., ['Headline', 'Image', 'Offer', 'Logo'])")
  }),
  layoutType: z.enum([
    "center_focused",
    "split_horizontal",
    "split_vertical",
    "grid",
    "asymmetric",
    "border_frame"
  ]).describe("The chosen layout structure for the final render"),
  imageRequirements: z.object({
    needsBackground: z.boolean().describe("Whether the poster requires a background image"),
    needsCutout: z.boolean().describe("Whether the poster requires a subject cutout image (no background)"),
    description: z.string().describe("Description of the ideal image(s) needed")
  })
});

export type DesignSpecification = z.infer<typeof designSpecificationSchema>;
