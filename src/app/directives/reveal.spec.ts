import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RevealDirective } from './reveal';

@Component({
  imports: [RevealDirective],
  template: `<div appReveal>content</div>`,
})
class HostComponent {}

describe('RevealDirective', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('shows content immediately when IntersectionObserver is unavailable', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const el = (fixture.nativeElement as HTMLElement).querySelector('div')!;
    expect(el.classList).toContain('reveal');
    expect(el.classList).toContain('is-visible');
  });

  it('waits until the element scrolls into view', async () => {
    let callback!: IntersectionObserverCallback;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          callback = cb;
        }
        observe() {}
        disconnect() {}
      },
    );
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const el = (fixture.nativeElement as HTMLElement).querySelector('div')!;
    expect(el.classList).not.toContain('is-visible');

    callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(el.classList).toContain('is-visible');
  });
});
