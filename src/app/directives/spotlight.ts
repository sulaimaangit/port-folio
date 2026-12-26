import { Directive, ElementRef, OnDestroy, inject } from '@angular/core';

/**
 * Tells the element where the pointer is, so its CSS can light up that spot.
 * A plain listener, because an Angular one would check the page on every movement.
 */
@Directive({ selector: '[appSpotlight]' })
export class SpotlightDirective implements OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly follow = ({ clientX, clientY }: PointerEvent): void => {
    const { left, top } = this.element.getBoundingClientRect();
    this.element.style.setProperty('--pointer-x', `${clientX - left}px`);
    this.element.style.setProperty('--pointer-y', `${clientY - top}px`);
  };

  constructor() {
    this.element.addEventListener('pointermove', this.follow, { passive: true });
  }

  ngOnDestroy(): void {
    this.element.removeEventListener('pointermove', this.follow);
  }
}
