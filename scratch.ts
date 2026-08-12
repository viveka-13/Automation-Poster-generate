import { GoogleGenAI, Type } from '@google/genai';

async function testGemini() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const prompt = "Generate a JSON spec for a 'Save the Earth' poster. Must contain headline and audience.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            audience: { type: Type.STRING }
          },
          required: ["headline", "audience"]
        }
      }
    });

    console.log("3.6-flash text:", response.text);
    console.log("3.6-flash raw response:", JSON.stringify(response, null, 2));

  } catch (err) {
    console.error("Error 3.6-flash:", err);
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            audience: { type: Type.STRING }
          },
          required: ["headline", "audience"]
        }
      }
    });

    console.log("3.5-flash text:", response.text);
    console.log("3.5-flash raw response:", JSON.stringify(response, null, 2));

  } catch (err) {
    console.error("Error 3.5-flash:", err);
  }
}

testGemini();
