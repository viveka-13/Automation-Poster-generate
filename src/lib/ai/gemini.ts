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
You MUST output valid JSON matching the exact schema provided.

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
`;

    const response = await this.ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: prompt,
      config: {
        systemInstruction: "You are an AI that strictly returns concise JSON. CRITICAL RULES: 1. Keep all text strings under 100 characters. 2. NEVER repeat the same word consecutively. 3. Be concise and professional.",
        maxOutputTokens: 4000,
        temperature: 0.7,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            content: {
              type: Type.OBJECT,
              properties: {
                headline: { type: Type.STRING },
                subheadline: { type: Type.STRING },
                offer: { type: Type.STRING },
                cta: { type: Type.STRING },
                body: { type: Type.STRING },
                features: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      description: { type: Type.STRING }
                    },
                    required: ["title", "description"]
                  }
                }
              },
              required: ["headline"]
            },
            design: {
              type: Type.OBJECT,
              properties: {
                purpose: { type: Type.STRING },
                audience: { type: Type.STRING },
                industry: { type: Type.STRING },
                theme: { type: Type.STRING },
                mood: { type: Type.STRING },
                visualStyle: { type: Type.STRING },
                colorPalette: { type: Type.ARRAY, items: { type: Type.STRING } },
                visualKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                typographyStyle: { type: Type.STRING },
                composition: { type: Type.STRING },
                informationHierarchy: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: [
                "purpose", "audience", "industry", "theme", "mood", 
                "visualStyle", "colorPalette", "visualKeywords", 
                "typographyStyle", "composition", "informationHierarchy"
              ]
            },
            layoutType: {
              type: Type.STRING,
              enum: [
                "center_focused",
                "split_horizontal",
                "split_vertical",
                "grid",
                "asymmetric",
                "border_frame"
              ]
            },
            imageRequirements: {
              type: Type.OBJECT,
              properties: {
                needsBackground: { type: Type.BOOLEAN },
                needsCutout: { type: Type.BOOLEAN },
                description: { type: Type.STRING }
              },
              required: ["needsBackground", "needsCutout", "description"]
            }
          },
          required: ["content", "design", "layoutType", "imageRequirements"]
        }
      }
    });

    let textResponse = response.text;
    if (!textResponse) {
      console.error("Gemini full empty response:", JSON.stringify(response, null, 2));
      throw new Error("Gemini returned an empty response. Check server terminal for full details (safety block or model error).");
    }

    // Clean up markdown wrapping if present
    textResponse = textResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '').trim();

    try {
      const parsedJson = JSON.parse(textResponse);
      const validated = designSpecificationSchema.parse(parsedJson);
      return validated;
    } catch (error: unknown) {
      console.error("Failed to parse or validate Gemini JSON response:");
      
      let errorMessage = "AI generated invalid design specification structure.";
      
      const err = error as Record<string, unknown>;
      
      if (err.issues && Array.isArray(err.issues)) {
        console.error("Zod Validation Issues:", JSON.stringify(err.issues, null, 2));
        errorMessage = "Validation error: " + err.issues.map((i: Record<string, unknown>) => `${Array.isArray(i.path) ? i.path.join('.') : ''}: ${i.message}`).join(", ");
      } else if (error instanceof Error) {
        console.error(error);
        errorMessage = "JSON Parse error: " + error.message;
      }
      
      const truncatedText = textResponse.length > 500 
        ? textResponse.substring(0, 500) + "... [TRUNCATED]" 
        : textResponse;
        
      console.error("Raw text was:", truncatedText);
      throw new Error(errorMessage);
    }
  }
}
