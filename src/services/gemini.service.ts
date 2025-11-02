
import { Injectable, signal } from '@angular/core';
import { GoogleGenAI, GenerateImagesResponse } from '@google/genai';

@Injectable({
  providedIn: 'root',
})
export class GeminiService {
  private ai: GoogleGenAI | null = null;
  public isInitialized = signal(false);

  constructor() {
    try {
      if (process.env.API_KEY) {
        this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        this.isInitialized.set(true);
      } else {
        console.error('API_KEY environment variable not found.');
        this.isInitialized.set(false);
      }
    } catch (e) {
      console.error('Failed to initialize GoogleGenAI:', e);
      this.isInitialized.set(false);
    }
  }

  async generateImage(prompt: string): Promise<string> {
    if (!this.ai || !this.isInitialized()) {
      throw new Error('Gemini AI client is not initialized. Check API Key.');
    }

    try {
      const response: GenerateImagesResponse = await this.ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/png',
          aspectRatio: '1:1',
        },
      });

      if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
      } else {
        throw new Error('No image was generated. The response may have been blocked due to safety policies.');
      }
    } catch (error) {
      console.error('Error generating image with Gemini API:', error);
      if (error instanceof Error) {
        if (error.message.includes('400') || error.message.includes('API key not valid')) {
            return Promise.reject(new Error('The API key is invalid. Please check your configuration.'));
        }
        if (error.message.includes('blocked') || error.message.includes('SAFETY')) {
            return Promise.reject(new Error('The request was blocked due to safety settings. Please try a different prompt.'));
        }
      }
      return Promise.reject(new Error('An unexpected error occurred while generating the image.'));
    }
  }
}
