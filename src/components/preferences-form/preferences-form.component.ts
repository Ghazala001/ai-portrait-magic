import { Component, ChangeDetectionStrategy, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserPreferences, OpportunityType } from '../../models/user.model';

@Component({
  selector: 'app-preferences-form',
  templateUrl: './preferences-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule]
})
export class PreferencesFormComponent {
  readonly preferences = signal<UserPreferences>({
    opportunityTypes: ['both'],
    jobTypes: [],
    industries: [],
    locations: [],
    remotePreference: 'any',
    salaryMin: undefined,
    salaryMax: undefined,
    scholarshipTypes: [],
    degreeLevel: [],
    fieldOfStudy: [],
  });

  readonly onPreferencesSaved = output<UserPreferences>();

  readonly jobTypeOptions = ['Full-time', 'Part-time', 'Contract', 'Internship'];
  readonly industryOptions = ['Technology', 'Finance', 'Healthcare', 'Education', 'Retail', 'Manufacturing'];
  readonly locationOptions = ['Remote', 'San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA', 'Boston, MA'];
  readonly scholarshipTypeOptions = ['Merit-based', 'Need-based', 'Athletic', 'Research', 'Diversity'];
  readonly degreeLevelOptions = ['Undergraduate', 'Graduate', 'Doctorate', 'Post-doctorate'];
  readonly fieldOfStudyOptions = ['Computer Science', 'Engineering', 'Business', 'Medicine', 'Arts', 'Sciences'];

  updateOpportunityType(type: OpportunityType): void {
    const current = this.preferences();
    if (type === 'both') {
      this.preferences.set({ ...current, opportunityTypes: ['both'] });
    } else {
      const types = current.opportunityTypes.filter(t => t !== 'both');
      if (types.includes(type)) {
        const filtered = types.filter(t => t !== type);
        this.preferences.set({ 
          ...current, 
          opportunityTypes: filtered.length === 0 ? ['both'] : filtered as OpportunityType[]
        });
      } else {
        this.preferences.set({ ...current, opportunityTypes: [...types, type] as OpportunityType[] });
      }
    }
  }

  toggleArrayItem(array: string[], item: string): string[] {
    if (array.includes(item)) {
      return array.filter(i => i !== item);
    }
    return [...array, item];
  }

  updateJobTypes(type: string): void {
    const current = this.preferences();
    this.preferences.set({
      ...current,
      jobTypes: this.toggleArrayItem(current.jobTypes || [], type)
    });
  }

  updateIndustries(industry: string): void {
    const current = this.preferences();
    this.preferences.set({
      ...current,
      industries: this.toggleArrayItem(current.industries || [], industry)
    });
  }

  updateLocations(location: string): void {
    const current = this.preferences();
    this.preferences.set({
      ...current,
      locations: this.toggleArrayItem(current.locations || [], location)
    });
  }

  updateScholarshipTypes(type: string): void {
    const current = this.preferences();
    this.preferences.set({
      ...current,
      scholarshipTypes: this.toggleArrayItem(current.scholarshipTypes || [], type)
    });
  }

  updateDegreeLevel(level: string): void {
    const current = this.preferences();
    this.preferences.set({
      ...current,
      degreeLevel: this.toggleArrayItem(current.degreeLevel || [], level)
    });
  }

  updateFieldOfStudy(field: string): void {
    const current = this.preferences();
    this.preferences.set({
      ...current,
      fieldOfStudy: this.toggleArrayItem(current.fieldOfStudy || [], field)
    });
  }

  updateRemotePreference(pref: 'remote' | 'hybrid' | 'onsite' | 'any'): void {
    const current = this.preferences();
    this.preferences.set({ ...current, remotePreference: pref });
  }

  updateSalaryMin(value: string): void {
    const current = this.preferences();
    const num = parseInt(value);
    this.preferences.set({ ...current, salaryMin: isNaN(num) ? undefined : num });
  }

  updateSalaryMax(value: string): void {
    const current = this.preferences();
    const num = parseInt(value);
    this.preferences.set({ ...current, salaryMax: isNaN(num) ? undefined : num });
  }

  savePreferences(): void {
    this.onPreferencesSaved.emit(this.preferences());
  }

  isOpportunityTypeSelected(type: OpportunityType): boolean {
    return this.preferences().opportunityTypes.includes(type);
  }
}
