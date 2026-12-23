import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';

const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789';
const FONT_SIZE = 16;
const FRAME_MS = 55;

/** Decorative falling-glyph canvas. Paused when off-screen, hidden tab, or reduced motion. */
@Component({
  selector: 'app-matrix-rain',
  template: '<canvas #canvas aria-hidden="true"></canvas>',
  styles: `
    :host {
      position: absolute;
      inset: 0;
      z-index: 0;
      overflow: hidden;
      pointer-events: none;
      -webkit-mask-image: linear-gradient(to bottom, #000 40%, transparent 100%);
      mask-image: linear-gradient(to bottom, #000 40%, transparent 100%);
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
      opacity: 0.16;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MatrixRainComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) private canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly zone = inject(NgZone);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  private context: CanvasRenderingContext2D | null = null;
  private drops: number[] = [];
  private frame?: number;
  private lastTick = 0;
  private inView = false;
  private resizeObserver?: ResizeObserver;
  private intersectionObserver?: IntersectionObserver;
  private readonly onVisibilityChange = (): void => this.updateRunning();

  ngAfterViewInit(): void {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    ) {
      return;
    }

    this.context = this.canvasRef.nativeElement.getContext('2d');
    if (!this.context) {
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.resize();
      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => this.resize());
        this.resizeObserver.observe(this.host.nativeElement);
      }
      if (typeof IntersectionObserver !== 'undefined') {
        this.intersectionObserver = new IntersectionObserver(([entry]) => {
          this.inView = entry.isIntersecting;
          this.updateRunning();
        });
        this.intersectionObserver.observe(this.host.nativeElement);
      } else {
        this.inView = true;
        this.updateRunning();
      }
      document.addEventListener('visibilitychange', this.onVisibilityChange);
    });
  }

  ngOnDestroy(): void {
    this.stop();
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
    }
  }

  private resize(): void {
    const canvas = this.canvasRef.nativeElement;
    const { width, height } = this.host.nativeElement.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * ratio));
    canvas.height = Math.max(1, Math.floor(height * ratio));
    this.context?.setTransform(ratio, 0, 0, ratio, 0, 0);

    const columns = Math.ceil(width / FONT_SIZE);
    const rows = Math.ceil(height / FONT_SIZE);
    this.drops = Array.from({ length: columns }, (_, i) => this.drops[i] ?? Math.random() * -rows);
  }

  private updateRunning(): void {
    const shouldRun = this.inView && document.visibilityState === 'visible';
    if (shouldRun && this.frame === undefined) {
      this.frame = requestAnimationFrame(this.tick);
    } else if (!shouldRun) {
      this.stop();
    }
  }

  private stop(): void {
    if (this.frame !== undefined) {
      cancelAnimationFrame(this.frame);
      this.frame = undefined;
    }
  }

  private readonly tick = (time: number): void => {
    this.frame = requestAnimationFrame(this.tick);
    if (time - this.lastTick < FRAME_MS || !this.context) {
      return;
    }
    this.lastTick = time;

    const ctx = this.context;
    const { width, height } = this.canvasRef.nativeElement.getBoundingClientRect();
    ctx.fillStyle = 'rgba(2, 8, 5, 0.12)';
    ctx.fillRect(0, 0, width, height);
    ctx.font = `${FONT_SIZE}px "DM Mono", monospace`;

    for (let i = 0; i < this.drops.length; i++) {
      const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      const y = this.drops[i] * FONT_SIZE;
      ctx.fillStyle = Math.random() > 0.975 ? '#c2ffd0' : '#00ff41';
      ctx.fillText(glyph, i * FONT_SIZE, y);

      if (y > height && Math.random() > 0.975) {
        this.drops[i] = 0;
      } else {
        this.drops[i] += 1;
      }
    }
  };
}
