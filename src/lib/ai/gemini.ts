import { GoogleGenAI, Type } from '@google/genai';
import { getServerEnv } from '@/config/env';
import { AIProvider } from './provider';
import { DesignSpecification, designSpecificationSchema } from '@/lib/validations/design';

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
    content: string, 
    brandContext: Record<string, unknown>, 
    platform: string
  ): Promise<DesignSpecification> {
    const prompt = `
You are an expert Creative Director and Senior Graphic Designer. 
Your task is to analyze the user's request and their brand identity, and output a highly structured design specification for an automated poster rendering system.

USER'S CONTENT REQUEST:
${content}

PLATFORM / DIMENSIONS:
${platform}

BRAND IDENTITY:
Name: ${brandContext.name || 'Not provided'}
Industry: ${brandContext.industry || 'Not provided'}
Description: ${brandContext.description || 'Not provided'}
Primary Color: ${brandContext.primary_color || 'Not provided'}
Secondary Color: ${brandContext.secondary_color || 'Not provided'}
Accent Color: ${brandContext.accent_color || 'Not provided'}

CRITICAL INSTRUCTION: You MUST output ONLY valid JSON matching this exact structure. Do not include any other text.
{
  "content": {
    "headline": "Main headline (5-8 words max)",
    "subheadline": "Supporting text (8-12 words max)",
    "offer": "Short offer text like '30% OFF' (1-3 words max)",
    "cta": "Button text like 'SHOP NOW' (1-3 words max)",
    "body": "Short description (2-3 short lines, max 160 characters)",
    "features": [
      { 
        "title": "Feature title (3-5 words max)", 
        "description": "Short description (8-12 words max)" 
      }
    ]
  },
  "design": {
    "purpose": "Promote sale",
    "audience": "Target demographic",
    "industry": "Retail",
    "theme": "Modern",
    "mood": "Energetic",
    "visualStyle": "Clean",
    "colorPalette": ["#000000"],
    "visualKeywords": ["keyword1", "keyword2"],
    "typographyStyle": "Bold",
    "composition": "Centered",
    "informationHierarchy": ["Headline", "Image"]
  },
  "layoutType": "center_focused",
  "imageRequirements": {
    "needsBackground": true,
    "needsCutout": false,
    "description": "Description of the required background image"
  }
}
`;

    const response = await this.ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: prompt,
      config: {
        systemInstruction: "You are an AI that strictly returns concise JSON. NEVER loop or repeat phrases. Keep all strings short. STRICT LIMITS: Headline (5-8 words), Subheadline (8-12 words), Body/Description (max 160 chars), Features (exactly 4 items, titles 3-5 words, descriptions 8-12 words), CTA (1-3 words).",
        maxOutputTokens: 2000,
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    });

    const parsed = this.extractAndParseJson(response.text);
    const validated = designSpecificationSchema.parse(parsed);
    return validated;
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
      // Replace single quotes used as string delimiters (rare but happens)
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
