import { Component, ChangeDetectionStrategy, signal, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Opportunity } from '../../models/opportunity.model';
import { OpportunityCardComponent } from '../opportunity-card/opportunity-card.component';

@Component({
  selector: 'app-opportunity-list',
  templateUrl: './opportunity-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, OpportunityCardComponent]
})
export class OpportunityListComponent {
  readonly opportunities = input.required<Opportunity[]>();
  readonly isLoading = input<boolean>(false);
  readonly onApply = output<Opportunity>();

  readonly sortBy = signal<'match' | 'date' | 'deadline'>('match');
  readonly filterType = signal<'all' | 'job' | 'scholarship'>('all');

  getSortedAndFilteredOpportunities(): Opportunity[] {
    let filtered = this.opportunities();

    if (this.filterType() !== 'all') {
      filtered = filtered.filter(opp => opp.type === this.filterType());
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (this.sortBy()) {
        case 'match':
          return (b.matchScore || 0) - (a.matchScore || 0);
        case 'date':
          return b.postedDate.getTime() - a.postedDate.getTime();
        case 'deadline':
          if (!a.deadline && !b.deadline) return 0;
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return a.deadline.getTime() - b.deadline.getTime();
        default:
          return 0;
      }
    });

    return sorted;
  }

  setSortBy(sort: 'match' | 'date' | 'deadline'): void {
    this.sortBy.set(sort);
  }

  setFilterType(type: 'all' | 'job' | 'scholarship'): void {
    this.filterType.set(type);
  }

  handleApply(opportunity: Opportunity): void {
    this.onApply.emit(opportunity);
  }
}
