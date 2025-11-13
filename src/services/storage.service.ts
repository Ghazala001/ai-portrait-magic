import { Injectable } from '@angular/core';
import { UserProfile } from '../models/user.model';
import { Application } from '../models/application.model';
import { Opportunity } from '../models/opportunity.model';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private readonly USER_PROFILE_KEY = 'job_assistant_user_profile';
  private readonly APPLICATIONS_KEY = 'job_assistant_applications';
  private readonly OPPORTUNITIES_KEY = 'job_assistant_opportunities';

  getUserProfile(): UserProfile | null {
    try {
      const data = localStorage.getItem(this.USER_PROFILE_KEY);
      if (!data) return null;
      const profile = JSON.parse(data);
      profile.createdAt = new Date(profile.createdAt);
      profile.updatedAt = new Date(profile.updatedAt);
      return profile;
    } catch (error) {
      console.error('Error reading user profile from storage:', error);
      return null;
    }
  }

  saveUserProfile(profile: UserProfile): void {
    try {
      profile.updatedAt = new Date();
      localStorage.setItem(this.USER_PROFILE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.error('Error saving user profile to storage:', error);
      throw new Error('Failed to save user profile');
    }
  }

  clearUserProfile(): void {
    localStorage.removeItem(this.USER_PROFILE_KEY);
  }

  getApplications(): Application[] {
    try {
      const data = localStorage.getItem(this.APPLICATIONS_KEY);
      if (!data) return [];
      const applications = JSON.parse(data);
      return applications.map((app: any) => ({
        ...app,
        appliedDate: new Date(app.appliedDate),
        lastUpdated: new Date(app.lastUpdated),
      }));
    } catch (error) {
      console.error('Error reading applications from storage:', error);
      return [];
    }
  }

  saveApplications(applications: Application[]): void {
    try {
      localStorage.setItem(this.APPLICATIONS_KEY, JSON.stringify(applications));
    } catch (error) {
      console.error('Error saving applications to storage:', error);
      throw new Error('Failed to save applications');
    }
  }

  getOpportunities(): Opportunity[] {
    try {
      const data = localStorage.getItem(this.OPPORTUNITIES_KEY);
      if (!data) return [];
      const opportunities = JSON.parse(data);
      return opportunities.map((opp: any) => ({
        ...opp,
        postedDate: new Date(opp.postedDate),
        scrapedDate: new Date(opp.scrapedDate),
        deadline: opp.deadline ? new Date(opp.deadline) : undefined,
      }));
    } catch (error) {
      console.error('Error reading opportunities from storage:', error);
      return [];
    }
  }

  saveOpportunities(opportunities: Opportunity[]): void {
    try {
      localStorage.setItem(this.OPPORTUNITIES_KEY, JSON.stringify(opportunities));
    } catch (error) {
      console.error('Error saving opportunities to storage:', error);
      throw new Error('Failed to save opportunities');
    }
  }

  clearAllData(): void {
    localStorage.removeItem(this.USER_PROFILE_KEY);
    localStorage.removeItem(this.APPLICATIONS_KEY);
    localStorage.removeItem(this.OPPORTUNITIES_KEY);
  }
}
