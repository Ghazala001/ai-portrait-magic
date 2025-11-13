export interface Application {
  id: string;
  opportunityId: string;
  opportunity: {
    title: string;
    company?: string;
    organization?: string;
    type: 'job' | 'scholarship';
  };
  status: ApplicationStatus;
  appliedDate: Date;
  lastUpdated: Date;
  formData?: Record<string, any>;
  draftContent?: string;
  notes?: string;
  matchScore: number;
}

export type ApplicationStatus = 
  | 'draft' 
  | 'ready-to-submit' 
  | 'submitted' 
  | 'in-review' 
  | 'interview-scheduled'
  | 'accepted' 
  | 'rejected' 
  | 'withdrawn';

export interface ApplicationStats {
  total: number;
  draft: number;
  submitted: number;
  inReview: number;
  accepted: number;
  rejected: number;
}
