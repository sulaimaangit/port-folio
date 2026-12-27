import { AfterViewInit, Component, ElementRef, OnDestroy, inject, input } from '@angular/core';
import { ProjectVisual } from '../../data/profile';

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
