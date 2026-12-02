import type { IPhysicsBadgeSolver, LanyardPhysicsState } from '../ports/portfolioPorts';

export interface LanyardPhysicsOptions {
  stiffness?: number;
  damping?: number;
  dragFollowSpeed?: number;
  maxDisplacementX?: number;
  maxDisplacementY?: number;
  rotationalDamping?: number;
}

const DEFAULT_OPTIONS: Required<LanyardPhysicsOptions> = {
  stiffness: 26,
  damping: 4.4,
  dragFollowSpeed: 22,
  maxDisplacementX: 2.35,
  maxDisplacementY: 1.55,
  rotationalDamping: 5.2,
};

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Pure damped spring-pendulum solver for the interactive 3D lanyard card.
 * Completely independent of Three.js or DOM APIs for deterministic unit testing.
 */
export class LanyardPhysicsSolver implements IPhysicsBadgeSolver {
  private readonly options: Required<LanyardPhysicsOptions>;
  private state: LanyardPhysicsState;
  private dragTargetX = 0;
  private dragTargetY = 0;
  private elapsed = 0;

  constructor(options: LanyardPhysicsOptions = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
    this.state = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rotZ: 0,
      rotY: 0,
      rotX: 0,
      vRotZ: 0,
      vRotY: 0,
      dragging: false,
    };
  }

  getState(): Readonly<LanyardPhysicsState> {
    return this.state;
  }

  beginDrag(targetX: number, targetY: number): void {
    this.state.dragging = true;
    this.dragTargetX = clamp(targetX, -this.options.maxDisplacementX, this.options.maxDisplacementX);
    this.dragTargetY = clamp(targetY, -this.options.maxDisplacementY, this.options.maxDisplacementY);
  }

  moveDrag(targetX: number, targetY: number): void {
    if (!this.state.dragging) return;
    this.dragTargetX = clamp(targetX, -this.options.maxDisplacementX, this.options.maxDisplacementX);
    this.dragTargetY = clamp(targetY, -this.options.maxDisplacementY, this.options.maxDisplacementY);
  }

  endDrag(): void {
    if (!this.state.dragging) return;
    this.state.dragging = false;
    // Impart a gentle release spin proportional to lateral velocity
    this.state.vRotY += clamp(this.state.vx * 0.45, -4.5, 4.5);
  }

  applyImpulse(ix: number, iy: number): void {
    this.state.vx = clamp(this.state.vx + ix, -12, 12);
    this.state.vy = clamp(this.state.vy + iy, -12, 12);
    this.state.vRotY = clamp(this.state.vRotY + ix * 0.35, -6, 6);
  }

  step(dtSeconds: number): Readonly<LanyardPhysicsState> {
    const dt = clamp(dtSeconds, 0.001, 0.05);
    this.elapsed += dt;

    if (this.state.dragging) {
      const prevX = this.state.x;
      const prevY = this.state.y;
      const alpha = 1 - Math.exp(-this.options.dragFollowSpeed * dt);

      this.state.x += (this.dragTargetX - this.state.x) * alpha;
      this.state.y += (this.dragTargetY - this.state.y) * alpha;

      this.state.vx = clamp((this.state.x - prevX) / dt, -14, 14);
      this.state.vy = clamp((this.state.y - prevY) / dt, -14, 14);

      const targetRotZ = clamp(-this.state.x * 0.22 - this.state.vx * 0.035, -0.68, 0.68);
      const targetRotY = clamp(this.state.vx * 0.09 + this.state.x * 0.16, -0.85, 0.85);
      const targetRotX = clamp(-this.state.vy * 0.04 + this.state.y * 0.12, -0.45, 0.45);

      this.state.rotZ += (targetRotZ - this.state.rotZ) * Math.min(1, dt * 14);
      this.state.rotY += (targetRotY - this.state.rotY) * Math.min(1, dt * 12);
      this.state.rotX += (targetRotX - this.state.rotX) * Math.min(1, dt * 12);
    } else {
      // Subtle ambient breathing drift when nearly at rest so the lanyard feels alive
      const restTargetX = Math.sin(this.elapsed * 0.9) * 0.035;
      const restTargetY = Math.cos(this.elapsed * 1.15) * 0.025;

      const ax = -this.options.stiffness * (this.state.x - restTargetX) - this.options.damping * this.state.vx;
      const ay = -this.options.stiffness * 1.15 * (this.state.y - restTargetY) - this.options.damping * 1.1 * this.state.vy;

      this.state.vx += ax * dt;
      this.state.vy += ay * dt;
      this.state.x = clamp(this.state.x + this.state.vx * dt, -this.options.maxDisplacementX * 1.1, this.options.maxDisplacementX * 1.1);
      this.state.y = clamp(this.state.y + this.state.vy * dt, -this.options.maxDisplacementY * 1.1, this.options.maxDisplacementY * 1.1);

      const desiredRotZ = clamp(-this.state.x * 0.24 - this.state.vx * 0.03, -0.68, 0.68);
      const rotZAccel = (desiredRotZ - this.state.rotZ) * 28 - this.state.vRotZ * this.options.rotationalDamping;
      this.state.vRotZ += rotZAccel * dt;
      this.state.rotZ += this.state.vRotZ * dt;

      const idleYaw = Math.sin(this.elapsed * 0.7) * 0.09;
      const rotYAccel = (idleYaw - this.state.rotY) * 14 - this.state.vRotY * 3.1;
      this.state.vRotY += rotYAccel * dt;
      this.state.rotY += this.state.vRotY * dt;

      const desiredRotX = clamp(this.state.y * 0.1 - this.state.vy * 0.02, -0.35, 0.35);
      this.state.rotX += (desiredRotX - this.state.rotX) * Math.min(1, dt * 10);
    }

    return this.state;
  }
}
