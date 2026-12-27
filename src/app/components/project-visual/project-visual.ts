import { AfterViewInit, Component, ElementRef, OnDestroy, inject, input } from '@angular/core';
import { ProjectVisual } from '../../data/profile';

/** Eleven curves between the same two points, each a little further along than the one before. */
const waves = Array.from({ length: 11 }, (_, line) => {
  const points = Array.from({ length: 81 }, (_, step) => {
    const x = step / 80;
    const y = Math.sin(Math.PI * x) ** 1.5 * Math.sin(2.6 * Math.PI * x + line * 0.16);
    return `${x * 480} ${(110 - 84 * y).toFixed(1)}`;
  });
  return `M${points.join('L')}`;
});

/**
 * A small moving diagram of how a project works. The motion is plain CSS and only runs while
 * the drawing is on screen. Standing still, it is a complete picture, so visitors who prefer
 * reduced motion miss nothing.
 */
@Component({
  selector: 'app-project-visual',
  templateUrl: './project-visual.html',
  styleUrl: './project-visual.css',
  host: { 'aria-hidden': 'true' },
})
export class ProjectVisualComponent implements AfterViewInit, OnDestroy {
  readonly visual = input.required<ProjectVisual>();
  readonly waves = waves;

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }
    this.observer = new IntersectionObserver(([entry]) =>
      this.element.classList.toggle('is-playing', entry.isIntersecting),
    );
    this.observer.observe(this.element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
