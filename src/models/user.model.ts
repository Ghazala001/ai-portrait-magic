export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  resumeText?: string;
  resumeFileName?: string;
  skills: string[];
  experience: WorkExperience[];
  education: Education[];
  preferences: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkExperience {
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  description: string;
  current: boolean;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  gpa?: string;
  current: boolean;
}

export interface UserPreferences {
  opportunityTypes: OpportunityType[];
  jobTypes?: string[];
  industries?: string[];
  locations?: string[];
  remotePreference?: 'remote' | 'hybrid' | 'onsite' | 'any';
  salaryMin?: number;
  salaryMax?: number;
  scholarshipTypes?: string[];
  degreeLevel?: string[];
  fieldOfStudy?: string[];
}

export type OpportunityType = 'job' | 'scholarship' | 'both';
