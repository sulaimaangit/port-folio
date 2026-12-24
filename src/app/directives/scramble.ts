import { AfterViewInit, Directive, ElementRef, OnDestroy, inject } from '@angular/core';

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789#$%&*+=<>/';
/** Characters that keep their place while the rest scrambles, so the heading's shape stays readable. */
const FIXED = /[\s.,'’!?]/;

/**
 * Matrix-style "decode" for headings: the first time the element scrolls into
 * view, its letters cycle through random glyphs and settle left to right.
 * Only text nodes change, so nested spans and line breaks keep their styles.
 * Screen readers get the real text through aria-label while it runs, and the
 * effect is skipped under reduced motion or without IntersectionObserver.
 */
@Directive({
  selector: '[appScramble]',
})
export class ScrambleDirective implements AfterViewInit, OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;
  private frame = 0;
  private texts: { node: Text; text: string }[] = [];

  ngAfterViewInit(): void {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          this.observer?.disconnect();
          this.start();
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    this.observer.observe(this.element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.finish();
  }

  private start(): void {
    const walker = document.createTreeWalker(this.element, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      if (node.data.trim()) {
        this.texts.push({ node, text: node.data });
      }
    }

    const total = this.texts.reduce((sum, { text }) => sum + text.length, 0);
    if (!total) {
      return;
    }

    this.element.setAttribute('aria-label', this.readableText());
    const duration = Math.min(1400, 600 + total * 18);
    const started = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      const settled = Math.floor(progress * total);
      let index = 0;

      for (const { node, text } of this.texts) {
        let out = '';
        for (const char of text) {
          out += index < settled || FIXED.test(char) ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          index++;
        }
        node.data = out;
      }

      if (progress < 1) {
        this.frame = requestAnimationFrame(tick);
      } else {
        this.finish();
      }
    };

    this.frame = requestAnimationFrame(tick);
  }

  /** The heading's text with line breaks read as spaces ("Systems built<br>to…" → "Systems built to…"). */
  private readableText(): string {
    const copy = this.element.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('br').forEach((br) => br.replaceWith(' '));
    return (copy.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  /** Restores the real text, whether the effect ran to the end or was cut short. */
  private finish(): void {
    cancelAnimationFrame(this.frame);
    for (const { node, text } of this.texts) {
      node.data = text;
    }
    this.texts = [];
    this.element.removeAttribute('aria-label');
  }
}
