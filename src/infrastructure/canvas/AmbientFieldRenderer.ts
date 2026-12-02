import type { ICanvasRenderer } from '../../core/ports/portfolioPorts';

interface SpatialNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  emphasis: boolean;
}

/**
 * Calm monochrome editorial spatial background canvas.
 * Renders ultra-subtle drifting architectural nodes and hairline graphite filaments
 * with zero visual clutter and automatic reduced-motion / tab visibility pausing.
 */
export class AmbientFieldRenderer implements ICanvasRenderer {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private nodes: SpatialNode[] = [];
  private rafId: number | null = null;
  private paused = false;
  private width = 0;
  private height = 0;
  private reducedMotion = false;

  mount(container: HTMLElement): void {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.handleResize();
    this.seedNodes();

    window.addEventListener('resize', this.handleResize);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);

    if (this.reducedMotion) {
      this.renderFrame(false);
    } else {
      this.loop();
    }
  }

  private handleResize = (): void => {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  private handleVisibilityChange = (): void => {
    this.paused = document.hidden;
  };

  private seedNodes(): void {
    const count = Math.min(30, Math.max(14, Math.floor((this.width * this.height) / 54000)));
    this.nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.18,
      radius: 1.2 + Math.random() * 1.4,
      opacity: 0.09 + Math.random() * 0.11,
      emphasis: idx % 4 === 0,
    }));
  }

  private renderFrame(advance: boolean): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const isDark =
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('dark');

    // Pure warm-neutral graphite/slate tones — strictly monochrome
    const lineRgb = isDark ? '160, 160, 168' : '29, 29, 31';
    const primaryDotRgb = isDark ? '190, 190, 198' : '29, 29, 31';
    const secondaryDotRgb = '120, 120, 128';

    for (const node of this.nodes) {
      if (advance) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < -20) node.x = this.width + 20;
        if (node.x > this.width + 20) node.x = -20;
        if (node.y < -20) node.y = this.height + 20;
        if (node.y > this.height + 20) node.y = -20;
      }
    }

    // Ultra-delicate monochrome node filaments
    const maxDist = 150;
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const a = this.nodes[i];
        const b = this.nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.045;
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(4)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Subtle monochrome spatial dots
    for (const node of this.nodes) {
      ctx.fillStyle = node.emphasis
        ? `rgba(${primaryDotRgb}, ${(node.opacity * 1.15).toFixed(3)})`
        : `rgba(${secondaryDotRgb}, ${node.opacity.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private loop = (): void => {
    this.rafId = window.requestAnimationFrame(this.loop);
    if (!this.paused) {
      this.renderFrame(true);
    }
  };

  setPaused(paused: boolean): void {
    this.paused = paused;
  }

  dispose(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this.handleResize);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.canvas?.remove();
    this.canvas = null;
    this.ctx = null;
  }
}
