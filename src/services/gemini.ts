import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface MuscleAnalysis {
  muscleMassEstimate: string;
  bodyFatEstimate: string;
  muscleDefinition: string;
  recommendations: string[];
  confidenceScore: number;
}

export async function analyzeMuscleMass(base64Image: string): Promise<MuscleAnalysis> {
  const prompt = `
    Analyze this image for fitness and muscle mass assessment. 
    Provide a detailed analysis including:
    1. Estimated muscle mass (qualitative or percentage if possible).
    2. Estimated body fat percentage (range).
    3. Muscle definition level (e.g., Low, Moderate, High, Professional).
    4. 3-5 specific fitness recommendations based on the physique shown.
    5. A confidence score (0-100).

    Return the result strictly as a JSON object with the following structure:
    {
      "muscleMassEstimate": "string",
      "bodyFatEstimate": "string",
      "muscleDefinition": "string",
      "recommendations": ["string", "string", ...],
      "confidenceScore": number
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(',')[1] || base64Image,
            },
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result as MuscleAnalysis;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw new Error("Failed to analyze physique. Please ensure the image is clear and shows muscle structure.");
  }
}
