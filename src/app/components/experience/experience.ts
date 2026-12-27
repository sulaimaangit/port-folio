import { Component, signal } from '@angular/core';
import { experience } from '../../data/profile';

const VISIBLE_DETAILS = 4;

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class ExperienceComponent {
  /** Newest first, so the current role is read first. */
  readonly entries = [...experience].reverse();
  readonly visibleDetails = VISIBLE_DETAILS;
  readonly expanded = signal<ReadonlySet<string>>(new Set());

  isExpanded(id: string): boolean {
    return this.expanded().has(id);
  }

  toggle(id: string): void {
    const next = new Set(this.expanded());
    if (!next.delete(id)) {
      next.add(id);
    }
    this.expanded.set(next);
  }
}
