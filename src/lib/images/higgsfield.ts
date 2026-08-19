import { ImageGenerationProvider, ImageGenerationOptions, GeneratedImage } from '@/lib/types/providers';

export class HiggsfieldProvider implements ImageGenerationProvider {
  readonly name = 'Higgsfield';
  private apiKey: string | undefined;

  constructor(apiKey?: string) {
    this.apiKey = apiKey;
  }

  async generate(options: ImageGenerationOptions): Promise<GeneratedImage> {
    if (!this.apiKey) {
      throw new Error('HIGGSFIELD_API_KEY is not configured.');
    }

    // Example payload assuming a standard REST API for Higgsfield
    const payload = {
      prompt: options.prompt,
      negative_prompt: options.negative_prompt,
      width: options.width || 1024,
      height: options.height || 1024,
      // Additional specific parameters for Higgsfield could go here
    };

    console.log(`[HiggsfieldProvider] Generating image with prompt: ${options.prompt}`);

    const response = await fetch('https://api.higgsfield.ai/v1/images/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Higgsfield API error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    
    // Assuming response structure contains a url
    if (!data.images || data.images.length === 0 || !data.images[0].url) {
      throw new Error('Invalid response from Higgsfield API');
    }

    return {
      url: data.images[0].url,
      width: payload.width,
      height: payload.height
    };
  }
}
