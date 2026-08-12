import { DesignSpecification } from '@/lib/validations/design';
import { ImageSearchProvider, ImageSearchResult, ImageSearchOptions } from '@/lib/types/providers';

export interface RankedImage extends ImageSearchResult {
  score: number;
}

export class ImageSearchService {
  constructor(private provider: ImageSearchProvider) {}

  /**
   * Find the best matching image for a design specification.
   */
  async findBestImage(spec: DesignSpecification): Promise<RankedImage | null> {
    const queries = this.generateQueries(spec);
    if (queries.length === 0) return null;

    const orientation = this.getOrientationRequirement(spec);

    // Fetch candidate images
    const options: Omit<ImageSearchOptions, 'query'> = {
      orientation, // We can ask the provider to pre-filter by orientation if supported
      per_page: 15 // Fetch plenty of candidates to rank
    };

    const candidates = await this.provider.multiSearch(queries, options);

    if (candidates.length === 0) {
      return null; // Fallback will be handled by the caller
    }

    return this.rankAndSelectBestImage(candidates, spec, orientation);
  }

  /**
   * Generates a ranked list of queries to try based on the DesignSpec.
   */
  private generateQueries(spec: DesignSpecification): string[] {
    const queries: string[] = [];
    const { imageRequirements, design } = spec;

    if (!imageRequirements.needsBackground && !imageRequirements.needsCutout) {
      return [];
    }

    // 1. Most specific: Try the exact image description if it's concise enough
    if (imageRequirements.description) {
      // Often descriptions are long sentences. We should extract key parts or just use it if short.
      // We'll clean it slightly: remove common noise words if possible, or just pass it directly.
      const desc = imageRequirements.description.trim();
      if (desc.length > 3 && desc.length < 50) {
        queries.push(desc);
      }
    }

    // 2. Visual Keywords combinations
    if (design.visualKeywords && design.visualKeywords.length > 0) {
      // Combine top 2-3 keywords
      const topKeywords = design.visualKeywords.slice(0, 3).join(' ');
      if (topKeywords && !queries.includes(topKeywords)) {
        queries.push(topKeywords);
      }

      // Add individual top keyword as a broad fallback
      const primaryKeyword = design.visualKeywords[0];
      if (primaryKeyword && !queries.includes(primaryKeyword)) {
        queries.push(primaryKeyword);
      }
    }

    // 3. Theme as a fallback
    if (design.theme && !queries.includes(design.theme)) {
      queries.push(design.theme);
    }

    return queries;
  }

  /**
   * Maps layout requirements to an image orientation.
   */
  private getOrientationRequirement(spec: DesignSpecification): 'landscape' | 'portrait' | 'square' | undefined {
    // Determine required orientation based on layoutType
    switch (spec.layoutType) {
      case 'split_horizontal':
        return 'landscape';
      case 'split_vertical':
        return 'portrait';
      case 'grid':
        return 'square';
      default:
        // center_focused, border_frame, asymmetric often prefer portrait for standard posters,
        // but we'll leave it undefined to let the ranking handle raw aspect ratio.
        return undefined;
    }
  }

  /**
   * Ranks candidates based on relevance, quality, and orientation.
   */
  private rankAndSelectBestImage(
    candidates: ImageSearchResult[],
    spec: DesignSpecification,
    preferredOrientation?: 'landscape' | 'portrait' | 'square'
  ): RankedImage | null {
    if (candidates.length === 0) return null;

    const ranked: RankedImage[] = candidates.map(image => {
      let score = 100; // Base score

      // 1. Resolution / Quality (Higher resolution is generally better for posters)
      const megaPixels = (image.width * image.height) / 1000000;
      // Cap the bonus at ~12 MP to avoid infinitely rewarding oversized images
      score += Math.min(megaPixels, 12) * 2; 

      // 2. Orientation matching
      const isLandscape = image.width > image.height;
      const isPortrait = image.height > image.width;
      const isSquare = Math.abs(image.width - image.height) < (image.width * 0.1); // Within 10%

      if (preferredOrientation === 'landscape' && isLandscape) score += 30;
      if (preferredOrientation === 'portrait' && isPortrait) score += 30;
      if (preferredOrientation === 'square' && isSquare) score += 30;

      // Penalize heavily if the orientation is completely opposite of what's requested
      if (preferredOrientation === 'landscape' && isPortrait) score -= 40;
      if (preferredOrientation === 'portrait' && isLandscape) score -= 40;

      // 3. Layout specific tweaks
      if (spec.layoutType === 'center_focused') {
        // Center focused layouts often need space in the middle for text.
        // It's hard to analyze visual center without AI, but we slightly prefer portrait/square 
        // images with plenty of resolution for cropping.
        if (isPortrait || isSquare) score += 10;
      }

      return { ...image, score };
    });

    // Sort descending by score
    ranked.sort((a, b) => b.score - a.score);

    return ranked[0]; // Return the best candidate
  }
}
