import { Component, ChangeDetectionStrategy, signal, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeminiService } from '../../services/gemini.service';
import { UserProfile } from '../../models/user.model';

@Component({
  selector: 'app-resume-upload',
  templateUrl: './resume-upload.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class ResumeUploadComponent {
  private geminiService = inject(GeminiService);

  readonly isProcessing = signal(false);
  readonly error = signal<string | null>(null);
  readonly fileName = signal<string | null>(null);
  
  readonly onResumeProcessed = output<Partial<UserProfile>>();

  async handleFileSelect(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    
    if (!file) return;

    this.fileName.set(file.name);
    this.error.set(null);
    this.isProcessing.set(true);

    try {
      const text = await this.readFileAsText(file);
      
      if (!this.geminiService.isInitialized()) {
        throw new Error('AI service is not initialized. Please check your API key.');
      }

      const parsedData = await this.geminiService.parseResume(text);
      
      this.onResumeProcessed.emit({
        ...parsedData,
        resumeText: text,
        resumeFileName: file.name,
      });
    } catch (err) {
      console.error('Error processing resume:', err);
      this.error.set(err instanceof Error ? err.message : 'Failed to process resume');
    } finally {
      this.isProcessing.set(false);
    }
  }

  private readFileAsText(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const result = e.target?.result;
        if (typeof result === 'string') {
          resolve(result);
        } else {
          reject(new Error('Failed to read file as text'));
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read file'));
      
      reader.readAsText(file);
    });
  }

  clearFile(): void {
    this.fileName.set(null);
    this.error.set(null);
  }
}
