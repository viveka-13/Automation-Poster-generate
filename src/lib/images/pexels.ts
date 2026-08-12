import { createClient, Photo, PhotosWithTotalResults, ErrorResponse } from 'pexels';
import { getServerEnv } from '@/config/env';
import { 
  ImageSearchProvider, 
  ImageSearchOptions, 
  ImageSearchResult 
} from '@/lib/types/providers';

// Simple in-memory cache for the lifetime of this Node.js process.
// This prevents redundant identical requests during the same generation session.
const cache = new Map<string, ImageSearchResult[]>();

export class PexelsProvider implements ImageSearchProvider {
  private client: ReturnType<typeof createClient>;
  readonly name = 'pexels';

  constructor() {
    const env = getServerEnv();
    if (!env.PEXELS_API_KEY) {
      throw new Error('PEXELS_API_KEY is not set in environment variables');
    }
    this.client = createClient(env.PEXELS_API_KEY);
  }

  async search(options: ImageSearchOptions): Promise<ImageSearchResult[]> {
    const cacheKey = JSON.stringify(options);
    if (cache.has(cacheKey)) {
      return cache.get(cacheKey)!;
    }

    try {
      const response = await this.client.photos.search({
        query: options.query,
        per_page: options.per_page || 15,
        page: options.page || 1,
        ...(options.orientation && { orientation: options.orientation }),
        ...(options.size && { size: options.size }),
        ...(options.color && { color: options.color }),
      });

      if (this.isErrorResponse(response)) {
        console.error('Pexels API Error:', response.error);
        return [];
      }

      const results = this.mapPhotosToResult((response as PhotosWithTotalResults).photos || []);
      
      // Save to cache
      cache.set(cacheKey, results);
      return results;

    } catch (error) {
      console.error('Pexels search exception:', error);
      return []; // Return empty array instead of throwing to allow fallbacks
    }
  }

  async multiSearch(
    queries: string[], 
    options?: Omit<ImageSearchOptions, 'query'>
  ): Promise<ImageSearchResult[]> {
    const allResults: ImageSearchResult[] = [];
    const seenIds = new Set<string | number>();

    // Run searches sequentially or in parallel? Let's do parallel to save time,
    // but limit to 3 to avoid hammering the API if many queries.
    const limitedQueries = queries.slice(0, 3);

    const searchPromises = limitedQueries.map(query => 
      this.search({ ...options, query })
    );

    const resultsArrays = await Promise.all(searchPromises);

    for (const results of resultsArrays) {
      for (const result of results) {
        if (!seenIds.has(result.id)) {
          seenIds.add(result.id);
          allResults.push(result);
        }
      }
    }

    return allResults;
  }

  private isErrorResponse(response: unknown): response is ErrorResponse {
    return typeof response === 'object' && response !== null && 'error' in response;
  }

  private mapPhotosToResult(photos: Photo[]): ImageSearchResult[] {
    return photos.map(photo => ({
      id: photo.id,
      url: photo.src.original, // Using original for high quality
      thumbnail_url: photo.src.medium, // Using medium for previews
      width: photo.width,
      height: photo.height,
      photographer: photo.photographer,
      source: 'pexels',
      alt: photo.alt || undefined
    }));
  }
}
