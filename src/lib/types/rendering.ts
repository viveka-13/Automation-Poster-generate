import { DesignSpecification } from "@/lib/validations/design";

/** All data needed by the rendering engine to produce a poster image. */
export interface RenderPosterInput {
  jobId: string;
  generationId: string;
  width: number;
  height: number;
  brand: {
    name: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    website?: string;
    phone?: string;
    email?: string;
  };
  /** Absolute URL of the logo image. */
  logoUrl?: string;
  /** Absolute URL of the Pexels (or other) background image. */
  backgroundImageUrl?: string;
  designSpec: DesignSpecification;
}

/** Platform dimensions lookup. */
export const PLATFORM_DIMENSIONS: Record<string, { width: number; height: number }> = {
  instagram_portrait: { width: 1080, height: 1350 },
  instagram_square: { width: 1080, height: 1080 },
  instagram_story: { width: 1080, height: 1920 },
  youtube_thumbnail: { width: 1280, height: 720 },
  a4: { width: 2480, height: 3508 },
};
