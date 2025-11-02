
import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { GeminiService } from '../../services/gemini.service';

@Component({
  selector: 'app-image-generator',
  templateUrl: './image-generator.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ImageGeneratorComponent {
  readonly geminiService = inject(GeminiService);

  readonly prompt = signal<string>('A photorealistic portrait of a woman with vibrant, galaxy-colored hair, smiling warmly.');
  readonly generatedImage = signal<string | null>(null);
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);
  readonly styleTags = ['Photorealistic', 'Anime', 'Fantasy Art', 'Cyberpunk', 'Steampunk', 'Vintage', 'Watercolor'];

  constructor() {
    if (!this.geminiService.isInitialized()) {
        this.error.set('AI service is not initialized. Please ensure the API key is correctly configured.');
    }
  }

  addStyleTag(tag: string): void {
    const currentPrompt = this.prompt();
    const newPrompt = currentPrompt ? `${currentPrompt}, ${tag} style` : `${tag} style`;
    this.prompt.set(newPrompt);
  }

  async generateImage(): Promise<void> {
    if (!this.prompt().trim() || this.isLoading()) {
      return;
    }
    
    if (!this.geminiService.isInitialized()) {
        this.error.set('Cannot generate image: AI service is not initialized.');
        return;
    }

    this.isLoading.set(true);
    this.error.set(null);
    this.generatedImage.set(null);

    try {
      const fullPrompt = `Generate a high-quality, artistic image of a woman. Description: ${this.prompt()}`;
      const imageDataUrl = await this.geminiService.generateImage(fullPrompt);
      this.generatedImage.set(imageDataUrl);
    } catch (e: unknown) {
      if (e instanceof Error) {
        this.error.set(e.message);
      } else {
        this.error.set('An unknown error occurred.');
      }
    } finally {
      this.isLoading.set(false);
    }
  }
}
