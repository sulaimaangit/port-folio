import { Injectable, signal } from '@angular/core';

/** Tracks which page section is currently in view, for nav highlighting. */
@Injectable({ providedIn: 'root' })
export class ActiveSectionService {
  readonly activeId = signal('home');

  private observer?: IntersectionObserver;

  observe(sections: readonly HTMLElement[]): void {
    this.disconnect();
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const visibility = new Map<string, number>();
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        // Pick the section that is closest to the top among those visible in the band.
        const visible = sections.filter((section) => (visibility.get(section.id) ?? 0) > 0);
        if (visible.length > 0) {
          this.activeId.set(visible[0].id);
        }
      },
      // A thin band just below the header decides the active section.
      { rootMargin: '-80px 0px -55% 0px', threshold: [0, 0.01, 0.5, 1] },
    );

    for (const section of sections) {
      this.observer.observe(section);
    }
  }

  disconnect(): void {
    this.observer?.disconnect();
    this.observer = undefined;
  }
}
