import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ScrambleDirective } from './scramble';

@Component({
  imports: [ScrambleDirective],
  template: `<h2 appScramble>Systems built<br /><span>to do real work.</span></h2>`,
})
class HostComponent {}

describe('ScrambleDirective', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('leaves the heading untouched when IntersectionObserver is unavailable', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const heading = (fixture.nativeElement as HTMLElement).querySelector('h2')!;
    expect(heading.textContent).toBe('Systems builtto do real work.');
    expect(heading.hasAttribute('aria-label')).toBe(false);
  });

  it('scrambles on first view, keeps nested markup, and settles on the real text', async () => {
    let onIntersect!: IntersectionObserverCallback;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          onIntersect = cb;
        }
        observe() {}
        disconnect() {}
      },
    );
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => frames.push(cb));
    vi.stubGlobal('cancelAnimationFrame', () => {});
    let now = 0;
    vi.spyOn(performance, 'now').mockImplementation(() => now);

    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
    const heading = (fixture.nativeElement as HTMLElement).querySelector('h2')!;

    frames.length = 0; // drop any frames Angular itself scheduled while rendering
    onIntersect([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(heading.getAttribute('aria-label')).toBe('Systems built to do real work.');

    frames.shift()!((now = 100));
    expect(heading.textContent).not.toBe('Systems builtto do real work.');
    expect(heading.textContent).toHaveLength('Systems builtto do real work.'.length);
    expect(heading.querySelector('span')).toBeTruthy();

    frames.shift()!((now = 5000));
    expect(heading.textContent).toBe('Systems builtto do real work.');
    expect(heading.hasAttribute('aria-label')).toBe(false);
  });
});
