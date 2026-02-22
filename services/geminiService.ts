
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getStylistRecommendations(userQuery: string, products: Product[]) {
  const productContext = products.map(p => ({
    id: p.id,
    name: p.name,
    category: p.category,
    color: p.color,
    description: p.description
  }));

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `User wants advice: "${userQuery}". 
    Based on our t-shirt collection, recommend 3 specific items and explain why they match the user's request.
    Collection: ${JSON.stringify(productContext)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                productId: { type: Type.STRING },
                reason: { type: Type.STRING }
              },
              required: ["productId", "reason"]
            }
          },
          summary: { type: Type.STRING }
        },
        required: ["recommendations", "summary"]
      }
    }
  });

  return JSON.parse(response.text);
}
