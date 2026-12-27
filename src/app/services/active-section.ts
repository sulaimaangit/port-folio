import { Injectable, signal } from '@angular/core';

/** Tracks which page section is currently in view, for nav highlighting. */
@Injectable({ providedIn: 'root' })
export class ActiveSectionService {
  readonly activeId = signal('home');

  private observer?: IntersectionObserver;
  private stopListening?: () => void;

  observe(sections: readonly HTMLElement[]): void {
    this.disconnect();
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const visibility = new Map<string, number>();
    const update = (): void => {
      // The last section can be too short to reach the band, so the end of the page selects it.
      const end = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY > 0 && window.scrollY >= end - 2) {
        this.activeId.set(sections[sections.length - 1].id);
        return;
      }
      // Pick the section that is closest to the top among those visible in the band.
      const visible = sections.find((section) => (visibility.get(section.id) ?? 0) > 0);
      if (visible) {
        this.activeId.set(visible.id);
      }
    };

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        update();
      },
      // A thin band just below the header decides the active section.
      { rootMargin: '-80px 0px -55% 0px', threshold: [0, 0.01, 0.5, 1] },
    );

    for (const section of sections) {
      this.observer.observe(section);
    }

    window.addEventListener('scroll', update, { passive: true });
    this.stopListening = () => window.removeEventListener('scroll', update);
  }

  disconnect(): void {
    this.observer?.disconnect();
    this.observer = undefined;
    this.stopListening?.();
    this.stopListening = undefined;
  }
}
