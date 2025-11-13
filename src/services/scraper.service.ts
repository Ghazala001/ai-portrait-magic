import { Injectable } from '@angular/core';
import { Opportunity } from '../models/opportunity.model';

@Injectable({
  providedIn: 'root',
})
export class ScraperService {
  private mockJobs: Opportunity[] = [
    {
      id: 'job-1',
      type: 'job',
      title: 'Senior Software Engineer',
      company: 'TechCorp Inc.',
      description: 'We are seeking an experienced software engineer to join our team. You will work on cutting-edge web applications using modern technologies.',
      requirements: ['5+ years experience', 'JavaScript/TypeScript', 'React or Angular', 'Node.js', 'Cloud platforms (AWS/Azure)'],
      location: 'San Francisco, CA',
      remote: true,
      salary: { min: 120000, max: 180000, currency: 'USD' },
      url: 'https://example.com/jobs/senior-software-engineer',
      postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      scrapedDate: new Date(),
      tags: ['Software Engineering', 'Full-time', 'Remote', 'JavaScript', 'React'],
    },
    {
      id: 'job-2',
      type: 'job',
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      description: 'Join our fast-growing startup as a frontend developer. Build beautiful, responsive user interfaces.',
      requirements: ['3+ years experience', 'React', 'TypeScript', 'CSS/Tailwind', 'REST APIs'],
      location: 'New York, NY',
      remote: false,
      salary: { min: 90000, max: 130000, currency: 'USD' },
      url: 'https://example.com/jobs/frontend-developer',
      postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      scrapedDate: new Date(),
      tags: ['Frontend', 'Full-time', 'On-site', 'React', 'TypeScript'],
    },
    {
      id: 'job-3',
      type: 'job',
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd',
      description: 'Looking for a versatile full stack developer to work on various client projects.',
      requirements: ['4+ years experience', 'JavaScript', 'Node.js', 'React/Vue', 'MongoDB/PostgreSQL', 'Docker'],
      location: 'Austin, TX',
      remote: true,
      salary: { min: 100000, max: 150000, currency: 'USD' },
      url: 'https://example.com/jobs/full-stack-developer',
      postedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      scrapedDate: new Date(),
      tags: ['Full Stack', 'Full-time', 'Remote', 'JavaScript', 'Node.js'],
    },
    {
      id: 'job-4',
      type: 'job',
      title: 'DevOps Engineer',
      company: 'CloudTech Systems',
      description: 'Manage and optimize our cloud infrastructure. Experience with CI/CD pipelines required.',
      requirements: ['3+ years experience', 'AWS/Azure/GCP', 'Kubernetes', 'Docker', 'CI/CD', 'Linux'],
      location: 'Seattle, WA',
      remote: true,
      salary: { min: 110000, max: 160000, currency: 'USD' },
      url: 'https://example.com/jobs/devops-engineer',
      postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      scrapedDate: new Date(),
      tags: ['DevOps', 'Full-time', 'Remote', 'AWS', 'Kubernetes'],
    },
    {
      id: 'job-5',
      type: 'job',
      title: 'Junior Web Developer',
      company: 'WebDev Agency',
      description: 'Entry-level position for recent graduates. Learn and grow with our experienced team.',
      requirements: ['0-2 years experience', 'HTML/CSS/JavaScript', 'Basic React knowledge', 'Git', 'Eager to learn'],
      location: 'Remote',
      remote: true,
      salary: { min: 60000, max: 80000, currency: 'USD' },
      url: 'https://example.com/jobs/junior-web-developer',
      postedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      scrapedDate: new Date(),
      tags: ['Junior', 'Full-time', 'Remote', 'JavaScript', 'Entry Level'],
    },
  ];

  private mockScholarships: Opportunity[] = [
    {
      id: 'scholarship-1',
      type: 'scholarship',
      title: 'Tech Excellence Scholarship',
      organization: 'Technology Foundation',
      description: 'Full scholarship for outstanding students pursuing computer science or related fields.',
      requirements: ['Enrolled in CS/Engineering program', 'GPA 3.5+', 'Demonstrated leadership', 'Financial need'],
      amount: 25000,
      deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      url: 'https://example.com/scholarships/tech-excellence',
      postedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      scrapedDate: new Date(),
      tags: ['Computer Science', 'Full Scholarship', 'Undergraduate', 'Graduate'],
    },
    {
      id: 'scholarship-2',
      type: 'scholarship',
      title: 'Women in STEM Scholarship',
      organization: 'STEM Diversity Initiative',
      description: 'Supporting women pursuing careers in science, technology, engineering, and mathematics.',
      requirements: ['Female student', 'STEM major', 'GPA 3.0+', 'Essay required'],
      amount: 15000,
      deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
      url: 'https://example.com/scholarships/women-in-stem',
      postedDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      scrapedDate: new Date(),
      tags: ['STEM', 'Women', 'Diversity', 'Undergraduate'],
    },
    {
      id: 'scholarship-3',
      type: 'scholarship',
      title: 'Graduate Research Fellowship',
      organization: 'National Science Foundation',
      description: 'Fellowship for graduate students conducting research in computer science and engineering.',
      requirements: ['Graduate student', 'Research proposal', 'Strong academic record', 'US citizen or permanent resident'],
      amount: 40000,
      deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      url: 'https://example.com/scholarships/graduate-research',
      postedDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      scrapedDate: new Date(),
      tags: ['Graduate', 'Research', 'Computer Science', 'Engineering'],
    },
    {
      id: 'scholarship-4',
      type: 'scholarship',
      title: 'Community College Transfer Scholarship',
      organization: 'Education Access Fund',
      description: 'Supporting community college students transferring to four-year institutions.',
      requirements: ['Community college student', 'Transferring to 4-year college', 'GPA 3.2+', 'Financial need'],
      amount: 10000,
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      url: 'https://example.com/scholarships/transfer-scholarship',
      postedDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      scrapedDate: new Date(),
      tags: ['Transfer', 'Community College', 'Undergraduate', 'Financial Aid'],
    },
  ];

  async scrapeOpportunities(): Promise<Opportunity[]> {
    await this.simulateDelay(1000);
    return [...this.mockJobs, ...this.mockScholarships];
  }

  async scrapeJobs(): Promise<Opportunity[]> {
    await this.simulateDelay(800);
    return this.mockJobs;
  }

  async scrapeScholarships(): Promise<Opportunity[]> {
    await this.simulateDelay(800);
    return this.mockScholarships;
  }

  private simulateDelay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
