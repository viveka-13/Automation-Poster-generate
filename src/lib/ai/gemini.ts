import { GoogleGenAI } from '@google/genai';
import { getServerEnv } from '@/config/env';
import { AIProvider } from './provider';
import { DesignSpecification, designSpecificationSchema, CreativeBrief } from '@/lib/validations/design';
import { AVAILABLE_TEMPLATE_IDS } from '@/lib/render/templates/index';
import { buildMasterSystemPrompt } from './master-prompt';

export class GeminiProvider implements AIProvider {
  private ai: GoogleGenAI;

  constructor() {
    const env = getServerEnv();
    if (!env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set');
    }
    
    this.ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
  }

  async generateDesignSpec(
    creativeBrief: CreativeBrief, 
    brandContext: Record<string, unknown>, 
    platform: string,
    recentTemplates: string[] = []
  ): Promise<DesignSpecification> {
    const templatesStr = AVAILABLE_TEMPLATE_IDS.map(id => `"${id}"`).join(", ");
    
    const penaltyStr = recentTemplates.length > 0 
      ? `\nRECENT TEMPLATES USED (AVOID THESE TO ENSURE DIVERSITY): \n${recentTemplates.join(", ")}\n` 
      : "";

    // Build the master system instruction with available templates
    const systemInstruction = buildMasterSystemPrompt(AVAILABLE_TEMPLATE_IDS);

    // The user-facing prompt contains the Creative Brief, platform, brand identity, and the JSON schema.
    const prompt = `
CREATIVE BRIEF (FROM CREATIVE DIRECTOR):
Campaign Objective: ${creativeBrief.campaignObjective}
Audience: ${creativeBrief.audience}
Visual Concept: ${creativeBrief.visualConcept}
Typography: ${creativeBrief.typographyDirection}
Composition: ${creativeBrief.compositionDirection}
Photography: ${creativeBrief.photographyDirection}
Negative Prompt: ${creativeBrief.negativePrompt || 'None'}

TEXT CONTENT:
Headline: ${creativeBrief.headline}
Subheadline: ${creativeBrief.subheadline || 'None'}
Offer: ${creativeBrief.offer || 'None'}
CTA: ${creativeBrief.cta || 'None'}

PLATFORM / DIMENSIONS:
${platform}

BRAND IDENTITY:
Name: ${brandContext.name || 'Not provided'}
Industry: ${brandContext.industry || 'Not provided'}
Description: ${brandContext.description || 'Not provided'}
Primary Color: ${brandContext.primary_color || 'Not provided'}
Secondary Color: ${brandContext.secondary_color || 'Not provided'}
Accent Color: ${brandContext.accent_color || 'Not provided'}
${penaltyStr}
OUTPUT JSON SCHEMA (respond with ONLY this structure):
{
  "content": {
    "headline": "Main headline (5-8 words max)",
    "subheadline": "Supporting text (8-12 words max)",
    "offer": "Short offer text like '30% OFF' (1-4 words max, omit if not applicable)",
    "cta": "Button text like 'SHOP NOW' (1-3 words max)",
    "body": "Short description (max 160 characters)",
    "features": [
      { 
        "title": "Feature title (3-5 words max)", 
        "description": "Short description (8-12 words max)" 
      }
    ]
  },
  "design": {
    "purpose": "Campaign objective",
    "audience": "Target demographic",
    "industry": "Industry",
    "theme": "Modern",
    "mood": "Professional",
    "visualStyle": "Clean",
    "colorPalette": ["#hex1", "#hex2"],
    "visualKeywords": ["keyword1", "keyword2", "keyword3"],
    "typographyStyle": "Bold Sans-Serif",
    "composition": "Layout description",
    "informationHierarchy": ["Headline", "Image", "CTA"]
  },
  "layoutType": "one of: [${templatesStr}]",
  "templateVariant": "A",
  "enhancedPrompt": "The creative brief summary",
  "imageRequirements": {
    "needsBackground": true,
    "needsCutout": false,
    "description": "Specific description of the required image for Pexels search, carrying over from the brief"
  }
}
`;

    // Model fallback chain — if one is overloaded, try the next
    const MODELS = [
      'gemini-3.6-flash',
      'gemini-3.5-flash',
      'gemini-flash-latest',
    ];

    let lastError: unknown;

    for (const model of MODELS) {
      try {
        console.log(`[GeminiProvider] Trying model: ${model}`);
        const response = await this.ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction,
            maxOutputTokens: 2000,
            temperature: 0.4,
            responseMimeType: "application/json"
          }
        });

        const parsed = this.extractAndParseJson(response.text);
        const validated = designSpecificationSchema.parse(parsed);
        console.log(`[GeminiProvider] Success with model: ${model}`);
        return validated;
      } catch (err) {
        lastError = err;
        const msg = err instanceof Error ? err.message : String(err);
        const is503 = msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('overloaded') || msg.includes('high demand');
        
        if (is503) {
          console.warn(`[GeminiProvider] Model ${model} is overloaded, trying next fallback...`);
          continue; // Try next model
        }
        // Non-503 error (e.g. bad JSON) — don't try another model, throw immediately
        throw err;
      }
    }

    // All models failed
    throw lastError ?? new Error('All Gemini models are currently overloaded. Please try again in a few minutes.');
  }

  /**
   * Robustly extract and parse JSON from a Gemini response string.
   * Handles markdown wrapping, trailing commas, unescaped newlines,
   * truncated output, and other common LLM quirks.
   */
  private extractAndParseJson(raw: string | undefined): Record<string, unknown> {
    if (!raw || raw.trim().length === 0) {
      throw new Error("Gemini returned an empty response.");
    }

    // 1. Strip markdown code fences and preamble
    let text = raw;
    // Remove ```json ... ``` wrapping
    text = text.replace(/^[\s\S]*?```(?:json)?\s*\n?/i, "");
    text = text.replace(/\n?\s*```[\s\S]*$/, "");

    // 2. Extract the outermost { ... } block
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace === -1) {
      throw new Error("No JSON object found in Gemini response.");
    }
    text = text.substring(firstBrace, lastBrace !== -1 ? lastBrace + 1 : undefined);

    // 3. If the JSON was truncated (no closing brace), try to close it
    if (lastBrace === -1 || lastBrace < firstBrace) {
      // Count unclosed braces / brackets and close them
      let braces = 0;
      let brackets = 0;
      let inString = false;
      let escape = false;
      for (const ch of text) {
        if (escape) { escape = false; continue; }
        if (ch === "\\") { escape = true; continue; }
        if (ch === '"') { inString = !inString; continue; }
        if (inString) continue;
        if (ch === "{") braces++;
        if (ch === "}") braces--;
        if (ch === "[") brackets++;
        if (ch === "]") brackets--;
      }
      while (brackets > 0) { text += "]"; brackets--; }
      while (braces > 0) { text += "}"; braces--; }
    }

    // 4. Fix common JSON errors
    // Remove trailing commas before } or ]
    text = text.replace(/,\s*([\]}])/g, "$1");
    // Remove control characters inside strings (unescaped newlines etc.)
    text = text.replace(/[\x00-\x1f](?=[^"]*")/g, " ");

    // 5. Try to parse
    try {
      return JSON.parse(text) as Record<string, unknown>;
    } catch {
      // 6. Second-pass: more aggressive cleanup
      // Remove any non-printable chars globally
      text = text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "");

      try {
        return JSON.parse(text) as Record<string, unknown>;
      } catch (finalErr) {
        const preview = text.length > 600 ? text.substring(0, 600) + "…[TRUNCATED]" : text;
        console.error("[GeminiProvider] Failed to parse JSON after repair. Preview:", preview);
        throw new Error(
          "AI returned malformed JSON that could not be repaired. Please try generating again. " +
          (finalErr instanceof Error ? finalErr.message : "")
        );
      }
    }
  }
}
