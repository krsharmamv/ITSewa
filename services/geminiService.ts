import { GoogleGenAI } from "@google/genai";

const AI_API_KEY = process.env.API_KEY || ''; 
// NOTE: In a real app, never expose API keys on the client side. 
// This is a demo simulation where we assume the key is safely injected or we mock the response if missing.

let ai: GoogleGenAI | null = null;
if (AI_API_KEY) {
  ai = new GoogleGenAI({ apiKey: AI_API_KEY });
}

export const getGeminiResponse = async (prompt: string): Promise<string> => {
  if (!ai) {
    // Fallback simulation if no API key is present
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("I am the IT Sewa AI Assistant. I can help you identify technical issues or suggest the right service category. (Please configure API_KEY to get real AI responses).");
      }, 1000);
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful IT support assistant for "IT Sewa", an Indian IT services booking platform. 
      Help the user diagnose their computer problem and recommend one of our service categories: Hardware Repair, Networking, Software, Cloud, or CCTV.
      Keep answers concise and helpful. 
      User Query: ${prompt}`,
    });
    return response.text || "Sorry, I couldn't process that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the AI server right now.";
  }
};