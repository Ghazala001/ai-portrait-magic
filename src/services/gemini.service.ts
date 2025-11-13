
import { Injectable, signal } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { UserProfile } from '../models/user.model';
import { Opportunity } from '../models/opportunity.model';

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

  async generateText(prompt: string): Promise<string> {
    if (!this.ai || !this.isInitialized()) {
      throw new Error('Gemini AI client is not initialized. Check API Key.');
    }

    try {
      const model = this.ai.models.generateContent({
        model: 'gemini-2.0-flash-exp',
        prompt: prompt,
      });

      const response = await model;
      if (response && response.text) {
        return response.text;
      } else {
        throw new Error('No text was generated.');
      }
    } catch (error) {
      console.error('Error generating text with Gemini API:', error);
      if (error instanceof Error) {
        if (error.message.includes('400') || error.message.includes('API key not valid')) {
          return Promise.reject(new Error('The API key is invalid. Please check your configuration.'));
        }
      }
      return Promise.reject(new Error('An unexpected error occurred while generating text.'));
    }
  }

  async parseResume(resumeText: string): Promise<Partial<UserProfile>> {
    const prompt = `
You are an expert resume parser. Extract structured information from the following resume text.
Return ONLY a valid JSON object with this exact structure (no markdown, no code blocks, just JSON):
{
  "name": "Full Name",
  "email": "email@example.com",
  "phone": "phone number",
  "skills": ["skill1", "skill2", "skill3"],
  "experience": [
    {
      "company": "Company Name",
      "position": "Job Title",
      "startDate": "YYYY-MM",
      "endDate": "YYYY-MM or empty if current",
      "description": "Brief description",
      "current": false
    }
  ],
  "education": [
    {
      "institution": "University Name",
      "degree": "Degree Type",
      "field": "Field of Study",
      "startDate": "YYYY-MM",
      "endDate": "YYYY-MM or empty if current",
      "gpa": "GPA if available",
      "current": false
    }
  ]
}

Resume text:
${resumeText}
`;

    try {
      const response = await this.generateText(prompt);
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('Failed to parse resume data');
    } catch (error) {
      console.error('Error parsing resume:', error);
      throw new Error('Failed to parse resume. Please try again.');
    }
  }

  async calculateMatchScore(userProfile: UserProfile, opportunity: Opportunity): Promise<number> {
    const prompt = `
You are an expert career advisor. Calculate a match score (0-100) between a candidate and an opportunity.
Consider: skills match, experience relevance, education requirements, location preferences.

Candidate Profile:
- Skills: ${userProfile.skills.join(', ')}
- Experience: ${userProfile.experience.length} positions
- Education: ${userProfile.education.map(e => `${e.degree} in ${e.field}`).join(', ')}
- Preferences: ${JSON.stringify(userProfile.preferences)}

Opportunity:
- Title: ${opportunity.title}
- Type: ${opportunity.type}
- Requirements: ${opportunity.requirements.join(', ')}
- Location: ${opportunity.location || 'Remote'}
- Description: ${opportunity.description}

Return ONLY a number between 0 and 100 representing the match score. No explanation, just the number.
`;

    try {
      const response = await this.generateText(prompt);
      const score = parseInt(response.trim());
      return isNaN(score) ? 50 : Math.min(100, Math.max(0, score));
    } catch (error) {
      console.error('Error calculating match score:', error);
      return 50;
    }
  }

  async checkEligibility(userProfile: UserProfile, opportunity: Opportunity): Promise<{
    status: 'eligible' | 'partially-eligible' | 'not-eligible';
    reason: string;
  }> {
    const prompt = `
You are an expert career advisor. Determine if a candidate is eligible for an opportunity.

Candidate Profile:
- Skills: ${userProfile.skills.join(', ')}
- Experience: ${userProfile.experience.length} positions, ${userProfile.experience.map(e => e.position).join(', ')}
- Education: ${userProfile.education.map(e => `${e.degree} in ${e.field}`).join(', ')}

Opportunity:
- Title: ${opportunity.title}
- Type: ${opportunity.type}
- Requirements: ${opportunity.requirements.join(', ')}
- Description: ${opportunity.description}

Return ONLY a valid JSON object with this structure (no markdown, no code blocks):
{
  "status": "eligible" or "partially-eligible" or "not-eligible",
  "reason": "Brief explanation in one sentence"
}
`;

    try {
      const response = await this.generateText(prompt);
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return { status: 'partially-eligible', reason: 'Unable to determine eligibility' };
    } catch (error) {
      console.error('Error checking eligibility:', error);
      return { status: 'partially-eligible', reason: 'Unable to determine eligibility' };
    }
  }

  async generateApplicationDraft(userProfile: UserProfile, opportunity: Opportunity): Promise<string> {
    const prompt = `
You are an expert application writer. Generate a professional application draft for the following opportunity.

Candidate Profile:
- Name: ${userProfile.name}
- Skills: ${userProfile.skills.join(', ')}
- Experience: ${userProfile.experience.map(e => `${e.position} at ${e.company}`).join(', ')}
- Education: ${userProfile.education.map(e => `${e.degree} in ${e.field} from ${e.institution}`).join(', ')}

Opportunity:
- Title: ${opportunity.title}
- Company/Organization: ${opportunity.company || opportunity.organization}
- Type: ${opportunity.type}
- Requirements: ${opportunity.requirements.join(', ')}

Generate a professional ${opportunity.type === 'job' ? 'cover letter' : 'scholarship application essay'} (200-300 words).
Make it compelling, specific, and tailored to this opportunity.
`;

    try {
      return await this.generateText(prompt);
    } catch (error) {
      console.error('Error generating application draft:', error);
      throw new Error('Failed to generate application draft. Please try again.');
    }
  }
}
