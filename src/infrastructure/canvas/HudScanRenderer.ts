import type { ICanvasRenderer } from '../../core/ports/portfolioPorts';

export interface HudScanRendererOptions {
  onProgressChange: (progress: number) => void;
}

interface ScanParticle {
  angle: number;
  radiusOffset: number;
  speed: number;
  size: number;
  alpha: number;
}

/**
 * Real-time Canvas 2D Cybernetic HUD & Spatial Laser Scanner for Screen 2 (About Me).
 * Drives orbital telemetry rings, radial precision ticks, orbiting cobalt spark,
 * and a luminous laser scanline synced with the portrait clip-path morph.
 */
export class HudScanRenderer implements ICanvasRenderer {
  private readonly options: HudScanRendererOptions;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private container: HTMLElement | null = null;
  private rafId: number | null = null;
  private resizeObserver: ResizeObserver | null = null;

  private active = false;
  private paused = false;
  private progress = 0;
  private lastReportedProgress = -1;
  private time = 0;
  private lastTimestamp = 0;
  private size = 340;
  private particles: ScanParticle[] = [];

  constructor(options: HudScanRendererOptions) {
    this.options = options;
    this.particles = Array.from({ length: 18 }, (_, i) => ({
      angle: (i / 18) * Math.PI * 2,
      radiusOffset: (i % 3) * 7 - 5,
      speed: 0.45 + (i % 4) * 0.22,
      size: 1.5 + (i % 3) * 0.8,
      alpha: 0.35 + (i % 4) * 0.15,
    }));
  }

  setActive(active: boolean): void {
    this.active = active;
  }

  mount(container: HTMLElement): void {
    this.container = container;
    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.handleResize();

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.handleResize());
      this.resizeObserver.observe(container);
    }

    this.lastTimestamp = performance.now();
    this.loop(this.lastTimestamp);
  }

  private handleResize(): void {
    if (!this.container || !this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.container.getBoundingClientRect();
    this.size = Math.max(rect.width, 240);
    this.canvas.width = Math.floor(this.size * dpr);
    this.canvas.height = Math.floor(this.size * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private loop = (timestamp: number): void => {
    this.rafId = window.requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, Math.max(0.001, (timestamp - this.lastTimestamp) / 1000));
    this.lastTimestamp = timestamp;

    if (this.paused || !this.ctx) return;

    this.time += dt;
    const target = this.active ? 1 : 0;
    const speed = this.active ? 2.4 : 2.9;

    if (Math.abs(target - this.progress) > 0.002) {
      this.progress += Math.sign(target - this.progress) * Math.min(Math.abs(target - this.progress), dt * speed);
    } else {
      this.progress = target;
    }

    if (Math.abs(this.progress - this.lastReportedProgress) > 0.003) {
      this.lastReportedProgress = this.progress;
      this.options.onProgressChange(this.progress);
    }

    this.draw();
  };

  private draw(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const s = this.size;
    const cx = s / 2;
    const cy = s / 2;
    const outerR = s * 0.485;
    const innerR = s * 0.425;
    const p = this.progress;

    ctx.clearRect(0, 0, s, s);

    // 1. Subtle resting outer orbital hairline ring
    ctx.save();
    ctx.strokeStyle = `rgba(0, 113, 227, ${(0.14 + p * 0.26).toFixed(3)})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.stroke();

    // 2. Rotating segmented spatial telemetry arcs
    ctx.translate(cx, cy);
    ctx.rotate(this.time * (0.28 + p * 0.72));
    ctx.strokeStyle = `rgba(14, 165, 233, ${(0.22 + p * 0.55).toFixed(3)})`;
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 3; i++) {
      const start = i * ((Math.PI * 2) / 3);
      ctx.beginPath();
      ctx.arc(0, 0, outerR - 5, start, start + 0.65 + p * 0.35);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Orbiting luminous cobalt spark (always gently alive, brightens in HUD mode)
    const sparkAngle = this.time * (0.85 + p * 1.4);
    const sx = cx + Math.cos(sparkAngle) * outerR;
    const sy = cy + Math.sin(sparkAngle) * outerR;
    const sparkGlow = ctx.createRadialGradient(sx, sy, 1, sx, sy, 12 + p * 6);
    sparkGlow.addColorStop(0, 'rgba(0, 113, 227, 0.95)');
    sparkGlow.addColorStop(0.45, 'rgba(14, 165, 233, 0.45)');
    sparkGlow.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = sparkGlow;
    ctx.beginPath();
    ctx.arc(sx, sy, 12 + p * 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
    ctx.fill();

    if (p <= 0.01) return;

    // 4. Precision counter-rotating radial degree ticks
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-this.time * 0.45);
    const tickCount = 36;
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const major = i % 3 === 0;
      const r1 = innerR + 4;
      const r2 = innerR + (major ? 12 : 7);
      ctx.strokeStyle = major
        ? `rgba(0, 113, 227, ${(0.55 * p).toFixed(3)})`
        : `rgba(14, 165, 233, ${(0.28 * p).toFixed(3)})`;
      ctx.lineWidth = major ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      ctx.stroke();
    }
    ctx.restore();

    // 5. Clipped interior Spatial Laser Scanline Beam
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, innerR - 2, 0, Math.PI * 2);
    ctx.clip();

    const portraitTop = cy - innerR;
    const portraitHeight = innerR * 2;

    // During transition (0 < p < 1), beam tracks exact morph boundary; at p === 1, soft ambient telemetry sweep
    const beamY =
      p < 0.995
        ? portraitTop + p * portraitHeight
        : portraitTop + ((Math.sin(this.time * 1.65) + 1) / 2) * portraitHeight;

    const beamIntensity = p < 0.995 ? 0.92 : 0.36;
    const beamGrad = ctx.createLinearGradient(0, beamY - 26, 0, beamY + 14);
    beamGrad.addColorStop(0, 'rgba(14, 165, 233, 0)');
    beamGrad.addColorStop(0.68, `rgba(14, 165, 233, ${(0.28 * beamIntensity).toFixed(3)})`);
    beamGrad.addColorStop(0.84, `rgba(0, 113, 227, ${(0.9 * beamIntensity).toFixed(3)})`);
    beamGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(cx - innerR, beamY - 26, portraitHeight, 40);

    // Crisp luminous laser core line
    ctx.strokeStyle = `rgba(224, 242, 254, ${(0.95 * beamIntensity).toFixed(3)})`;
    ctx.lineWidth = p < 0.995 ? 2.4 : 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - innerR, beamY);
    ctx.lineTo(cx + innerR, beamY);
    ctx.stroke();

    // Floating holographic telemetry motes inside the ring
    for (const pt of this.particles) {
      const a = pt.angle + this.time * pt.speed;
      const r = innerR * 0.72 + pt.radiusOffset;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      ctx.fillStyle = `rgba(0, 113, 227, ${(pt.alpha * p).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
  }

  dispose(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.resizeObserver?.disconnect();
    this.canvas?.remove();
    this.canvas = null;
    this.ctx = null;
    this.container = null;
  }
}
