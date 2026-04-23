
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateArtDescription = async (title: string, category: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a poetic and professional art gallery description for an artwork titled "${title}" in the category of "${category}". Keep it under 60 words.`,
    });
    return response.text || "No description generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "A masterfully crafted piece reflecting contemporary sensibilities.";
  }
};

export const suggestArtQuery = async (preferences: string[]): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on these art preferences: ${preferences.join(', ')}, suggest 3 unique, short search terms (e.g., 'minimalist oil', 'neon digital') that a collector might look for.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    return ["Oil Landscapes", "Abstract Canvas", "Modern Digital"];
  }
};
