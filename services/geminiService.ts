import { GoogleGenAI } from "@google/genai";
import { CartoonStyle } from "../types";

// Prefer Vite-style env var; fall back to process for compatibility
const apiKey =
  (typeof import.meta !== "undefined" && import.meta.env.VITE_GEMINI_API_KEY) ||
  process.env.GEMINI_API_KEY ||
  process.env.API_KEY;

if (!apiKey) {
  // Fail fast with a clear error so UI can display a friendly message
  throw new Error("Missing Gemini API key. Set VITE_GEMINI_API_KEY before build.");
}

const ai = new GoogleGenAI({ apiKey });

/**
 * Converts a File object to a Base64 string suitable for Gemini API.
 */
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateCartoonAvatar = async (
  imageFile: File, 
  style: CartoonStyle
): Promise<string> => {
  try {
    const imagePart = await fileToGenerativePart(imageFile);
    
    // Using gemini-2.5-flash-image for image editing/variation tasks
    const model = 'gemini-2.5-flash-image';
    
    // Prompt emphasized for minimalism and simplicity
    const prompt = `Transform this person into a minimalist cartoon avatar ${style.promptModifier}. 
    Focus on the face. Maintain key features (hair, glasses, gender) but use a simplified, clean art style.
    Use bold lines and flat colors.
    The background MUST be a simple solid soft color or completely white.
    Do not include detailed shading or complex backgrounds. Keep it simple and cute.
    Return only the generated image.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          imagePart,
          { text: prompt }
        ]
      }
    });

    // Extract the image from the response
    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No candidates returned from Gemini.");
    }

    const parts = candidates[0].content.parts;
    let base64Image = "";

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        base64Image = part.inlineData.data;
        break; 
      }
    }

    if (!base64Image) {
      throw new Error("No image data found in the response.");
    }

    return `data:image/png;base64,${base64Image}`;

  } catch (error) {
    console.error("Error generating avatar:", error);
    throw error;
  }
};