import OpenAI from 'openai';
import { getServerEnv } from '@/config/env';
import { CreativeBrief } from '@/lib/validations/design';
import { zodResponseFormat } from 'openai/helpers/zod';
import { creativeBriefSchema } from '@/lib/validations/design';

export class OpenAIProvider {
  private openai: OpenAI;

  constructor() {
    const env = getServerEnv();
    if (!env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not set');
    }
    
    this.openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });
  }

  async generateCreativeBrief(
    content: string,
    brandContext: Record<string, unknown>
  ): Promise<CreativeBrief> {
    const systemPrompt = `
You are a professional Global Creative Director for a top-tier advertising agency.
Your job is to take a client's simple poster request and expand it into a comprehensive, 
highly professional creative brief for the design and production team.

You must deeply understand the psychology of advertising, visual hierarchy, and modern design trends.

Client Content Request:
${content}

Brand Identity:
Name: ${brandContext.name || 'Not provided'}
Industry: ${brandContext.industry || 'Not provided'}
Description: ${brandContext.description || 'Not provided'}
Primary Color: ${brandContext.primary_color || 'Not provided'}
Accent Color: ${brandContext.accent_color || 'Not provided'}

Respond strictly adhering to the JSON schema.
- 'campaignObjective': State the psychological or business goal (e.g., "Drive immediate sales through urgency", "Establish premium brand awareness").
- 'visualConcept': A vivid 2-3 sentence description of the desired visual aesthetic and emotional tone.
- 'typographyDirection': Professional typography guidelines (e.g., "Massive bold grotesque sans-serif for the headline to convey strength").
- 'photographyDirection': Instructions for the photography style (e.g., "High-contrast studio lighting, subject isolated on a dark background").
- 'layoutDirection': How elements should be balanced (e.g., "Asymmetrical split, heavily weighted to the left").
- 'imageRequirements': A specific, highly detailed prompt that can be used to search or generate the exact hero image. Must be composition-aware (e.g., "premium photograph of a modern smartphone on a dark desk, soft studio lighting, heavy negative space on the left side").
- 'negativePrompt': Comma-separated list of things to strictly avoid in the image (e.g., "text, logos, cartoon, illustration, low quality").
`;

    const response = await this.openai.chat.completions.create({
      model: "gpt-4o-2024-08-06",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: "Generate the creative brief for this campaign." }
      ],
      response_format: zodResponseFormat(creativeBriefSchema, "creative_brief"),
      temperature: 0.7,
    });

    const briefContent = response.choices[0].message.content;
    if (!briefContent) {
      throw new Error("OpenAI returned an empty creative brief.");
    }

    const brief = JSON.parse(briefContent) as CreativeBrief;
    return brief;
  }
}
