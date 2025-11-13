import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Application, ApplicationStats } from '../../models/application.model';

@Component({
  selector: 'app-application-dashboard',
  templateUrl: './application-dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class ApplicationDashboardComponent {
  readonly applications = input.required<Application[]>();
  readonly stats = input.required<ApplicationStats>();

  getStatusColor(status: string): string {
    switch (status) {
      case 'draft':
      case 'ready-to-submit':
        return 'bg-gray-500/20 text-gray-400 border-gray-500';
      case 'submitted':
        return 'bg-blue-500/20 text-blue-400 border-blue-500';
      case 'in-review':
      case 'interview-scheduled':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500';
      case 'accepted':
        return 'bg-green-500/20 text-green-400 border-green-500';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500';
      case 'withdrawn':
        return 'bg-gray-500/20 text-gray-400 border-gray-500';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500';
    }
  }

  getStatusText(status: string): string {
    return status.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  getRecentApplications(): Application[] {
    return [...this.applications()]
      .sort((a, b) => b.lastUpdated.getTime() - a.lastUpdated.getTime())
      .slice(0, 5);
  }
}
