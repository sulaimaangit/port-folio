import { Component, signal } from '@angular/core';
import { journey } from '../../data/profile';
import { ScrambleDirective } from '../../directives/scramble';

const VISIBLE_DETAILS = 4;

@Component({
  selector: 'app-journey',
  imports: [ScrambleDirective],
  templateUrl: './journey.html',
  styleUrl: './journey.css',
})
export class JourneyComponent {
  /** Newest first, so the current role is read first. */
  readonly entries = [...journey].reverse();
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
