export interface Opportunity {
  id: string;
  type: 'job' | 'scholarship';
  title: string;
  company?: string;
  organization?: string;
  description: string;
  requirements: string[];
  location?: string;
  remote?: boolean;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  amount?: number;
  deadline?: Date;
  url: string;
  postedDate: Date;
  scrapedDate: Date;
  tags: string[];
  matchScore?: number;
  eligibilityStatus?: 'eligible' | 'partially-eligible' | 'not-eligible';
  eligibilityReason?: string;
}

export interface OpportunityFilter {
  type?: 'job' | 'scholarship' | 'both';
  minMatchScore?: number;
  location?: string;
  remote?: boolean;
  tags?: string[];
  eligibilityStatus?: 'eligible' | 'partially-eligible' | 'not-eligible';
}
