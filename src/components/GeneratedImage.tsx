import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Loader2, RefreshCw } from 'lucide-react';

interface GeneratedImageProps {
  prompt: string;
  alt: string;
  className?: string;
  fallbackUrl?: string;
}

export const GeneratedImage = ({ prompt, alt, className, fallbackUrl }: GeneratedImageProps) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const generateImage = async () => {
    setLoading(true);
    setError(false);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: `A high-quality, professional agricultural photograph of ${prompt}. Realistic, detailed, bright lighting.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
          },
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          setImageUrl(`data:image/png;base64,${base64EncodeString}`);
          return;
        }
      }
      throw new Error("No image part found");
    } catch (err: any) {
      const isQuotaError = err?.message?.includes('429') || err?.message?.includes('RESOURCE_EXHAUSTED');
      
      if (!isQuotaError) {
        console.error("Image generation failed:", err);
      }

      if (fallbackUrl) {
        setImageUrl(fallbackUrl);
      } else {
        // Fallback to Picsum with a seed based on the prompt
        const seed = prompt.toLowerCase().replace(/[^a-z0-9]/g, '-');
        setImageUrl(`https://picsum.photos/seed/${seed}/800/450`);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Add a small random delay to stagger requests and avoid hitting rate limits simultaneously
    const delay = Math.floor(Math.random() * 2000);
    const timer = setTimeout(() => {
      generateImage();
    }, delay);
    
    return () => clearTimeout(timer);
  }, [prompt]);

  if (loading) {
    return (
      <div className={`flex items-center justify-center bg-slate-100 ${className}`}>
        <Loader2 className="animate-spin text-agri-green" size={32} />
      </div>
    );
  }

  if (error || !imageUrl) {
    return (
      <div className={`flex flex-col items-center justify-center bg-slate-100 gap-2 ${className}`}>
        <p className="text-xs text-slate-400">Failed to generate image</p>
        <button 
          onClick={generateImage}
          className="p-2 rounded-full bg-white shadow-sm hover:bg-slate-50 text-agri-green"
        >
          <RefreshCw size={16} />
        </button>
      </div>
    );
  }

  return (
    <img 
      src={imageUrl} 
      alt={alt} 
      className={className}
      referrerPolicy="no-referrer"
    />
  );
};
