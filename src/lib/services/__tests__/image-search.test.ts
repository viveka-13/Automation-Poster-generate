/**
 * Phase 7 Verification Script — Image Search Service
 * 
 * Tests:
 * - Query generation from DesignSpecification
 * - Image ranking logic
 * - Orientation matching
 * - No-results handling
 * - API failure handling
 * 
 * Run with: npx tsx src/lib/services/__tests__/image-search.test.ts
 */

import { ImageSearchService, RankedImage } from '../image-search.service';
import { ImageSearchProvider, ImageSearchOptions, ImageSearchResult } from '@/lib/types/providers';
import { DesignSpecification } from '@/lib/validations/design';

// ─── Mock Provider ───────────────────────────────────────────

class MockPexelsProvider implements ImageSearchProvider {
  readonly name = 'mock-pexels';
  private mockResults: ImageSearchResult[];
  private shouldFail: boolean;

  constructor(mockResults: ImageSearchResult[] = [], shouldFail = false) {
    this.mockResults = mockResults;
    this.shouldFail = shouldFail;
  }

  async search(options: ImageSearchOptions): Promise<ImageSearchResult[]> {
    if (this.shouldFail) throw new Error('Simulated Pexels API failure');
    return this.mockResults;
  }

  async multiSearch(queries: string[], options?: Omit<ImageSearchOptions, 'query'>): Promise<ImageSearchResult[]> {
    if (this.shouldFail) throw new Error('Simulated Pexels API failure');
    return this.mockResults;
  }
}

// ─── Test Data ───────────────────────────────────────────────

const sampleSpec: DesignSpecification = {
  content: {
    headline: 'Save Water, Save Life',
    subheadline: 'Join our community initiative',
    cta: 'Learn More',
  },
  design: {
    purpose: 'Promote a water conservation campaign',
    audience: 'General public',
    industry: 'Environment',
    theme: 'Modern Minimalist',
    mood: 'Inspiring',
    visualStyle: 'Clean photography with overlay text',
    colorPalette: ['#2196F3', '#4CAF50', '#FFFFFF'],
    visualKeywords: ['water conservation', 'clean water', 'environment', 'community'],
    typographyStyle: 'Bold Sans-Serif',
    composition: 'Centered text over full-bleed image',
    informationHierarchy: ['Headline', 'Image', 'CTA', 'Logo'],
  },
  layoutType: 'center_focused',
  templateVariant: 'A',
  imageRequirements: {
    needsBackground: true,
    needsCutout: false,
    description: 'People saving water in a community setting',
  },
};

const sampleImages: ImageSearchResult[] = [
  {
    id: 1001,
    url: 'https://images.pexels.com/photos/1001/water-landscape.jpg',
    thumbnail_url: 'https://images.pexels.com/photos/1001/water-landscape-thumb.jpg',
    width: 4000,
    height: 2667, // Landscape
    photographer: 'Alice',
    source: 'pexels',
    alt: 'water landscape',
  },
  {
    id: 1002,
    url: 'https://images.pexels.com/photos/1002/water-portrait.jpg',
    thumbnail_url: 'https://images.pexels.com/photos/1002/water-portrait-thumb.jpg',
    width: 2667,
    height: 4000, // Portrait
    photographer: 'Bob',
    source: 'pexels',
    alt: 'water portrait',
  },
  {
    id: 1003,
    url: 'https://images.pexels.com/photos/1003/water-small.jpg',
    thumbnail_url: 'https://images.pexels.com/photos/1003/water-small-thumb.jpg',
    width: 640,
    height: 480, // Landscape, low-res
    photographer: 'Charlie',
    source: 'pexels',
    alt: 'water small',
  },
  {
    id: 1004,
    url: 'https://images.pexels.com/photos/1004/water-square.jpg',
    thumbnail_url: 'https://images.pexels.com/photos/1004/water-square-thumb.jpg',
    width: 2000,
    height: 2000, // Square
    photographer: 'Dana',
    source: 'pexels',
    alt: 'water square',
  },
];

// ─── Test Runner ─────────────────────────────────────────────

let passed = 0;
let failed = 0;

function assert(condition: boolean, testName: string) {
  if (condition) {
    console.log(`  ✅ ${testName}`);
    passed++;
  } else {
    console.log(`  ❌ ${testName}`);
    failed++;
  }
}

async function runTests() {
  console.log('\n🧪 Phase 7: Image Search Service Tests\n');

  // ── Test 1: Query Generation ──────────────────────────────
  console.log('📋 Test Group: Query Generation');
  {
    const provider = new MockPexelsProvider(sampleImages);
    const service = new ImageSearchService(provider);
    // We can't access private methods directly, but we can verify behavior
    // by checking that findBestImage calls multiSearch which implies queries were generated
    const result = await service.findBestImage(sampleSpec);
    assert(result !== null, 'Generates queries and returns a result from valid spec');
  }

  {
    const specNoImage: DesignSpecification = {
      ...sampleSpec,
      imageRequirements: { needsBackground: false, needsCutout: false, description: '' },
    };
    const provider = new MockPexelsProvider(sampleImages);
    const service = new ImageSearchService(provider);
    const result = await service.findBestImage(specNoImage);
    assert(result === null, 'Returns null when no image is needed');
  }

  // ── Test 2: Ranking — Resolution Preference ───────────────
  console.log('\n📋 Test Group: Image Ranking');
  {
    const provider = new MockPexelsProvider(sampleImages);
    const service = new ImageSearchService(provider);
    const result = await service.findBestImage(sampleSpec);
    // center_focused prefers portrait/square, and high-res portrait (id:1002) should win
    assert(result !== null, 'Returns a ranked image');
    assert(result!.id === 1002, 'Selects high-res portrait for center_focused layout');
    assert(result!.score > 100, 'Score is above base (100)');
  }

  // ── Test 3: Orientation — Landscape Layout ────────────────
  console.log('\n📋 Test Group: Orientation Matching');
  {
    const landscapeSpec: DesignSpecification = {
      ...sampleSpec,
      layoutType: 'split_horizontal', // Should prefer landscape
    };
    const provider = new MockPexelsProvider(sampleImages);
    const service = new ImageSearchService(provider);
    const result = await service.findBestImage(landscapeSpec);
    assert(result !== null, 'Returns result for landscape layout');
    assert(result!.id === 1001, 'Selects landscape image (id:1001) for split_horizontal');
  }

  {
    const squareSpec: DesignSpecification = {
      ...sampleSpec,
      layoutType: 'grid', // Should prefer square
    };
    const provider = new MockPexelsProvider(sampleImages);
    const service = new ImageSearchService(provider);
    const result = await service.findBestImage(squareSpec);
    assert(result !== null, 'Returns result for square layout');
    assert(result!.id === 1004, 'Selects square image (id:1004) for grid layout');
  }

  // ── Test 4: No Results Handling ───────────────────────────
  console.log('\n📋 Test Group: No Results / Fallback');
  {
    const provider = new MockPexelsProvider([]); // Empty results
    const service = new ImageSearchService(provider);
    const result = await service.findBestImage(sampleSpec);
    assert(result === null, 'Returns null when Pexels returns no images');
  }

  // ── Test 5: API Failure Handling ──────────────────────────
  console.log('\n📋 Test Group: API Failure');
  {
    const provider = new MockPexelsProvider([], true); // Will throw
    const service = new ImageSearchService(provider);
    try {
      const result = await service.findBestImage(sampleSpec);
      // The service itself doesn't catch — the caller (posters.ts action) catches.
      // So this should throw.
      assert(false, 'Should have thrown on API failure');
    } catch {
      assert(true, 'Propagates API failure error to caller for handling');
    }
  }

  // ── Summary ───────────────────────────────────────────────
  console.log(`\n${'─'.repeat(50)}`);
  console.log(`Results: ${passed} passed, ${failed} failed, ${passed + failed} total`);
  if (failed === 0) {
    console.log('🎉 All tests passed!\n');
  } else {
    console.log('⚠️  Some tests failed.\n');
    process.exit(1);
  }
}

runTests();
