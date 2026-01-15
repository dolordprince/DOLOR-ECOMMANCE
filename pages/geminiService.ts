import { GoogleGenAI, Type } from "@google/genai";

// Helper to get client safely
const getClient = () => {
  const apiKey = process.env.API_KEY; // Injected by environment
  if (!apiKey) throw new Error("API Key not found");
  return new GoogleGenAI({ apiKey });
};

// Text Generation
export const generateProductContent = async (baseName: string, category: string) => {
  try {
    const ai = getClient();
    const prompt = `Generate a creative marketing title, a short professional description (max 2 sentences), a price (number only), and a list of 3 key features for a premium tech product.
    Product Base Name: ${baseName}
    Category: ${category}
    Brand Tone: Minimal, Bold, Premium.
    Output JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            price: { type: Type.NUMBER },
            features: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Content Gen Error:", error);
    return null;
  }
};

/**
 * Generates an image using Google's GenAI models.
 * Uses 'gemini-2.5-flash-image' for 1K (Free/Standard) requests.
 * Uses 'gemini-3-pro-image-preview' for 2K/4K (Premium) requests.
 */
export const generateImage = async (prompt: string, size: '1K' | '2K' | '4K' = '1K') => {
  // Allow error to bubble up so UI can handle 403/404 API key prompts
  const ai = getClient();
  
  // Select model based on size/quality requirements
  const isHighQuality = size === '2K' || size === '4K';
  const model = isHighQuality ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';

  const config: any = {};
  
  if (isHighQuality) {
      config.imageConfig = {
        aspectRatio: '1:1',
        imageSize: size
      };
  } else {
      // gemini-2.5-flash-image config
      config.imageConfig = {
        aspectRatio: '1:1'
      };
  }

  // Try generating content
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [{ text: `Professional, photorealistic, cinematic lighting, minimal background. Subject: ${prompt}` }]
    },
    config
  });

  // Robustly find the image part
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

// Chatbot
export const chatWithAI = async (message: string, context: string) => {
  try {
    const ai = getClient();
    const systemInstruction = `You are a helpful sales assistant for Dolor Tech. 
    Tone: Professional, Concise, Helpful. 
    Context: ${context}
    Answer ONLY based on the context provided about products. If unknown, escalate to human.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: { systemInstruction }
    });

    return response.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm having trouble connecting to the network right now.";
  }
};