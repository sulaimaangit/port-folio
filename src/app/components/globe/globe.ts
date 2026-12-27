import { AfterViewInit, Component, ElementRef, OnDestroy, viewChild } from '@angular/core';
import { LAND, NORTHERNMOST, STEP } from './land';

const RADIANS = Math.PI / 180;
const TILT = 16 * RADIANS;
/** How far the globe swings to each side of Chennai, and how long it takes there and back. */
const SWING_DEGREES = 36;
const SWING_SECONDS = 40;
const FRAME_MS = 1000 / 30;
const SHADES = 5;

interface Spot {
  longitude: number;
  sin: number;
  cos: number;
}

const spot = (latitude: number, longitude: number): Spot => ({
  longitude: longitude * RADIANS,
  sin: Math.sin(latitude * RADIANS),
  cos: Math.cos(latitude * RADIANS),
});

const CHENNAI = { latitude: 13.08, longitude: 80.27 };
const light = spot(CHENNAI.latitude, CHENNAI.longitude);
const land = LAND.flatMap((row, index) =>
  [...row].flatMap((cell, column) =>
    cell === '#' ? [spot(NORTHERNMOST - index * STEP, ((column + 0.5) / row.length) * 360 - 180)] : [],
  ),
);

/** Position on a globe of radius 1. `depth` is 1 at the point nearest to the viewer, below 0 behind. */
export function project({ longitude, sin, cos }: Spot, turn: number) {
  const angle = longitude + turn;
  const front = cos * Math.cos(angle);
  return {
    x: cos * Math.sin(angle),
    y: front * Math.sin(TILT) - sin * Math.cos(TILT),
    depth: sin * Math.sin(TILT) + front * Math.cos(TILT),
  };
}

/**
 * A globe of dots that swings gently around a light on Chennai. It only moves while it is on
 * screen, and stands still with Chennai in front for visitors who prefer reduced motion.
 */
@Component({
  selector: 'app-globe',
  template: '<canvas #canvas></canvas>',
  styleUrl: './globe.css',
  host: { 'aria-hidden': 'true' },
})
export class GlobeComponent implements AfterViewInit, OnDestroy {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private context: CanvasRenderingContext2D | null = null;
  private colors = { dot: '', light: '' };
  private visibility?: IntersectionObserver;
  private size?: ResizeObserver;
  private frame = 0;
  private started = 0;
  private drawn = 0;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }
    const canvas = this.canvas().nativeElement;
    const style = getComputedStyle(canvas);
    this.context = canvas.getContext('2d');
    this.colors = {
      dot: style.getPropertyValue('--accent'),
      light: style.getPropertyValue('--ink'),
    };

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.size = new ResizeObserver(() => this.draw(-CHENNAI.longitude, 0.4));
      this.size.observe(canvas);
      return;
    }
    this.visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(this.frame);
      if (entry.isIntersecting) {
        this.started = performance.now();
        this.frame = requestAnimationFrame(this.turn);
      }
    });
    this.visibility.observe(canvas);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    this.visibility?.disconnect();
    this.size?.disconnect();
  }

  private readonly turn = (now: number): void => {
    this.frame = requestAnimationFrame(this.turn);
    if (now - this.drawn < FRAME_MS - 2) {
      return;
    }
    this.drawn = now;
    const seconds = Math.max(0, now - this.started) / 1000;
    const swing = SWING_DEGREES * Math.cos((2 * Math.PI * seconds) / SWING_SECONDS);
    this.draw(-CHENNAI.longitude - swing, (seconds % 4) / 4);
  };

  /** `degrees` turns the globe, `pulse` runs from 0 to 1 while the ring around the light grows. */
  private draw(degrees: number, pulse: number): void {
    const context = this.context;
    if (!context) {
      return;
    }
    const { canvas } = context;
    const width = canvas.clientWidth;
    const scale = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(width * scale)) {
      canvas.width = canvas.height = Math.round(width * scale);
    }
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.clearRect(0, 0, width, width);
    context.translate(width / 2, width / 2);

    const radius = width / 2 - 2;
    const turn = degrees * RADIANS;
    const dot = Math.max(0.8, radius / 140);

    // Dots near the edge are fainter. A few fixed shades mean only a few drawing calls. Each dot is
    // a line without length and with round ends, which is quicker to draw than a circle.
    const shades = Array.from({ length: SHADES }, () => new Path2D());
    for (const place of land) {
      const { x, y, depth } = project(place, turn);
      if (depth > 0.04) {
        const path = shades[Math.min(SHADES - 1, Math.floor(depth * SHADES))];
        path.moveTo(x * radius, y * radius);
        path.lineTo(x * radius, y * radius);
      }
    }
    context.strokeStyle = this.colors.dot;
    context.lineWidth = dot * 2;
    context.lineCap = 'round';
    shades.forEach((path, shade) => {
      context.globalAlpha = 0.14 + (0.5 * shade) / (SHADES - 1);
      context.stroke(path);
    });
    context.lineWidth = 1;

    context.globalAlpha = 0.16;
    context.beginPath();
    context.arc(0, 0, radius, 0, 2 * Math.PI);
    context.stroke();

    const { x, y, depth } = project(light, turn);
    if (depth > 0) {
      const strength = Math.min(1, depth * 4);
      context.fillStyle = context.strokeStyle = this.colors.light;
      context.globalAlpha = strength;
      context.beginPath();
      context.arc(x * radius, y * radius, dot * 2.4, 0, 2 * Math.PI);
      context.fill();
      context.globalAlpha = strength * 0.7 * (1 - pulse);
      context.beginPath();
      context.arc(x * radius, y * radius, dot * (2.4 + 10 * pulse), 0, 2 * Math.PI);
      context.stroke();
    }
  }
}
