import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Opportunity } from '../../models/opportunity.model';

@Component({
  selector: 'app-opportunity-card',
  templateUrl: './opportunity-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class OpportunityCardComponent {
  readonly opportunity = input.required<Opportunity>();
  readonly onApply = output<Opportunity>();

  getMatchScoreColor(score: number): string {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-orange-400';
  }

  getMatchScoreBg(score: number): string {
    if (score >= 80) return 'bg-green-500/20 border-green-500';
    if (score >= 60) return 'bg-yellow-500/20 border-yellow-500';
    return 'bg-orange-500/20 border-orange-500';
  }

  getEligibilityColor(status?: string): string {
    if (status === 'eligible') return 'bg-green-500/20 text-green-400 border-green-500';
    if (status === 'partially-eligible') return 'bg-yellow-500/20 text-yellow-400 border-yellow-500';
    return 'bg-red-500/20 text-red-400 border-red-500';
  }

  getEligibilityText(status?: string): string {
    if (status === 'eligible') return 'Eligible';
    if (status === 'partially-eligible') return 'Partially Eligible';
    return 'Not Eligible';
  }

  formatSalary(salary?: { min: number; max: number; currency: string }): string {
    if (!salary) return '';
    return `$${(salary.min / 1000).toFixed(0)}k - $${(salary.max / 1000).toFixed(0)}k`;
  }

  formatAmount(amount?: number): string {
    if (!amount) return '';
    return `$${amount.toLocaleString()}`;
  }

  formatDeadline(deadline?: Date): string {
    if (!deadline) return '';
    const days = Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    if (days < 0) return 'Expired';
    if (days === 0) return 'Today';
    if (days === 1) return 'Tomorrow';
    return `${days} days left`;
  }

  apply(): void {
    this.onApply.emit(this.opportunity());
  }
}
