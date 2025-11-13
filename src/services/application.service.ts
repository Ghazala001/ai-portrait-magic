import { Injectable, inject, signal } from '@angular/core';
import { Application, ApplicationStats, ApplicationStatus } from '../models/application.model';
import { Opportunity } from '../models/opportunity.model';
import { UserProfile } from '../models/user.model';
import { StorageService } from './storage.service';
import { GeminiService } from './gemini.service';

@Injectable({
  providedIn: 'root',
})
export class ApplicationService {
  private storageService = inject(StorageService);
  private geminiService = inject(GeminiService);

  private applicationsSignal = signal<Application[]>([]);
  public applications = this.applicationsSignal.asReadonly();

  constructor() {
    this.loadApplications();
  }

  private loadApplications(): void {
    const apps = this.storageService.getApplications();
    this.applicationsSignal.set(apps);
  }

  getApplicationById(id: string): Application | undefined {
    return this.applicationsSignal().find(app => app.id === id);
  }

  getApplicationByOpportunityId(opportunityId: string): Application | undefined {
    return this.applicationsSignal().find(app => app.opportunityId === opportunityId);
  }

  async createApplication(
    opportunity: Opportunity,
    userProfile: UserProfile,
    generateDraft: boolean = false
  ): Promise<Application> {
    const existingApp = this.getApplicationByOpportunityId(opportunity.id);
    if (existingApp) {
      throw new Error('Application already exists for this opportunity');
    }

    let draftContent: string | undefined;
    if (generateDraft && this.geminiService.isInitialized()) {
      try {
        draftContent = await this.geminiService.generateApplicationDraft(userProfile, opportunity);
      } catch (error) {
        console.error('Failed to generate draft:', error);
      }
    }

    const application: Application = {
      id: this.generateId(),
      opportunityId: opportunity.id,
      opportunity: {
        title: opportunity.title,
        company: opportunity.company,
        organization: opportunity.organization,
        type: opportunity.type,
      },
      status: 'draft',
      appliedDate: new Date(),
      lastUpdated: new Date(),
      matchScore: opportunity.matchScore || 0,
      draftContent,
    };

    const apps = [...this.applicationsSignal(), application];
    this.applicationsSignal.set(apps);
    this.storageService.saveApplications(apps);

    return application;
  }

  updateApplicationStatus(id: string, status: ApplicationStatus): void {
    const apps = this.applicationsSignal().map(app => {
      if (app.id === id) {
        return { ...app, status, lastUpdated: new Date() };
      }
      return app;
    });
    this.applicationsSignal.set(apps);
    this.storageService.saveApplications(apps);
  }

  updateApplicationFormData(id: string, formData: Record<string, any>): void {
    const apps = this.applicationsSignal().map(app => {
      if (app.id === id) {
        return { ...app, formData, lastUpdated: new Date() };
      }
      return app;
    });
    this.applicationsSignal.set(apps);
    this.storageService.saveApplications(apps);
  }

  updateApplicationDraft(id: string, draftContent: string): void {
    const apps = this.applicationsSignal().map(app => {
      if (app.id === id) {
        return { ...app, draftContent, lastUpdated: new Date() };
      }
      return app;
    });
    this.applicationsSignal.set(apps);
    this.storageService.saveApplications(apps);
  }

  updateApplicationNotes(id: string, notes: string): void {
    const apps = this.applicationsSignal().map(app => {
      if (app.id === id) {
        return { ...app, notes, lastUpdated: new Date() };
      }
      return app;
    });
    this.applicationsSignal.set(apps);
    this.storageService.saveApplications(apps);
  }

  deleteApplication(id: string): void {
    const apps = this.applicationsSignal().filter(app => app.id !== id);
    this.applicationsSignal.set(apps);
    this.storageService.saveApplications(apps);
  }

  getApplicationStats(): ApplicationStats {
    const apps = this.applicationsSignal();
    return {
      total: apps.length,
      draft: apps.filter(a => a.status === 'draft' || a.status === 'ready-to-submit').length,
      submitted: apps.filter(a => a.status === 'submitted').length,
      inReview: apps.filter(a => a.status === 'in-review' || a.status === 'interview-scheduled').length,
      accepted: apps.filter(a => a.status === 'accepted').length,
      rejected: apps.filter(a => a.status === 'rejected').length,
    };
  }

  private generateId(): string {
    return `app-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
