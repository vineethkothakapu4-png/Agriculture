import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface DetectionResult {
  disease: string;
  confidence: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  detailedAnalysis: string;
  products: string[];
}

const DETECTION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    disease: { type: Type.STRING },
    confidence: { type: Type.STRING },
    symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
    treatment: { type: Type.ARRAY, items: { type: Type.STRING } },
    prevention: { type: Type.ARRAY, items: { type: Type.STRING } },
    products: { type: Type.ARRAY, items: { type: Type.STRING } },
    detailedAnalysis: { type: Type.STRING },
  },
  required: ["disease", "confidence", "symptoms", "treatment", "prevention", "products", "detailedAnalysis"],
};

export async function detectDisease(base64Image: string): Promise<DetectionResult> {
  const model = "gemini-flash-latest";
  
  try {
    const prompt = `
      You are an expert agricultural pathologist. Analyze this crop image and identify any diseases.
      Provide a complete and comprehensive analysis.
      If the crop is healthy, identify it as 'Healthy' and provide tips for maintenance.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(",")[1],
            },
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: DETECTION_SCHEMA,
      },
    });

    if (!response.text) {
      throw new Error("No response text from Gemini API");
    }

    return JSON.parse(response.text);
  } catch (error: any) {
    const isQuotaError = error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED');
    if (isQuotaError) {
      console.warn("Gemini API quota exceeded for disease detection.");
      throw new Error("QUOTA_EXCEEDED");
    }
    console.error("Gemini detectDisease error:", error);
    throw error;
  }
}

export async function queryDiseaseByText(query: string): Promise<DetectionResult> {
  const model = "gemini-flash-latest";
  
  try {
    const prompt = `
      You are an expert agricultural pathologist. A farmer has described a problem with their crop as follows:
      "${query}"
      
      Analyze this description and identify the most likely disease or problem.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: { parts: [{ text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: DETECTION_SCHEMA,
      },
    });

    if (!response.text) {
      throw new Error("No response text from Gemini API");
    }

    return JSON.parse(response.text);
  } catch (error: any) {
    const isQuotaError = error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED');
    if (isQuotaError) {
      console.warn("Gemini API quota exceeded for text query.");
      throw new Error("QUOTA_EXCEEDED");
    }
    console.error("Gemini queryDiseaseByText error:", error);
    throw error;
  }
}

export interface WeatherImpactAnalysis {
  climateSummary: string;
  dailyForecasts: WeatherImpactDay[];
}

export interface WeatherImpactDay {
  date: string;
  temp: number;
  condition: string;
  diseases: {
    name: string;
    reason: string;
    prevention: string;
  }[];
}

export async function analyzeWeatherImpact(location: string, forecastData: any[]): Promise<WeatherImpactAnalysis> {
  const model = "gemini-flash-latest";
  
  try {
    const prompt = `
      You are an expert agricultural meteorologist and pathologist. 
      Analyze the following weather forecast for ${location} and identify potential crop diseases that might occur due to these conditions.
      
      Forecast Data:
      ${JSON.stringify(forecastData)}
      
      Tasks:
      1. Analyze climate changes in the next 5 days (trends in temp, humidity, rainfall).
      2. Identify possible crop diseases that may occur due to these weather conditions.
      3. Explain why the disease may occur based on temperature, humidity, and rainfall.
      4. Provide preventive measures for farmers.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: { parts: [{ text: prompt }] },
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            climateSummary: { type: Type.STRING },
            dailyForecasts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  date: { type: Type.STRING },
                  temp: { type: Type.NUMBER },
                  condition: { type: Type.STRING },
                  diseases: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        reason: { type: Type.STRING },
                        prevention: { type: Type.STRING },
                      },
                      required: ["name", "reason", "prevention"],
                    }
                  }
                },
                required: ["date", "temp", "condition", "diseases"],
              }
            }
          },
          required: ["climateSummary", "dailyForecasts"],
        }
      },
    });

    if (!response.text) {
      throw new Error("No response text from Gemini API");
    }

    return JSON.parse(response.text);
  } catch (error: any) {
    const isQuotaError = error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED');
    if (isQuotaError) {
      console.warn("Gemini API quota exceeded for weather analysis.");
      throw new Error("QUOTA_EXCEEDED");
    }
    console.error("Gemini analyzeWeatherImpact error:", error);
    throw error;
  }
}
