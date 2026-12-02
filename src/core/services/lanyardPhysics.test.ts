import { describe, expect, it } from 'vitest';
import { LanyardPhysicsSolver } from './lanyardPhysics';

describe('LanyardPhysicsSolver', () => {
  it('smoothly tracks drag coordinates and clamps displacement within bounds', () => {
    const solver = new LanyardPhysicsSolver({
      maxDisplacementX: 2.0,
      maxDisplacementY: 1.5,
    });

    solver.beginDrag(10, -8);
    for (let i = 0; i < 60; i++) {
      solver.step(1 / 60);
    }

    const state = solver.getState();
    expect(state.dragging).toBe(true);
    expect(state.x).toBeGreaterThan(1.85);
    expect(state.x).toBeLessThanOrEqual(2.0);
    expect(state.y).toBeLessThan(-1.35);
    expect(state.y).toBeGreaterThanOrEqual(-1.5);
  });

  it('swings back toward equilibrium with damping after release', () => {
    const solver = new LanyardPhysicsSolver();

    solver.beginDrag(1.8, -0.6);
    for (let i = 0; i < 40; i++) {
      solver.step(1 / 60);
    }

    const draggedX = solver.getState().x;
    expect(draggedX).toBeGreaterThan(1.5);

    solver.endDrag();
    expect(solver.getState().dragging).toBe(false);

    // Simulate 3 seconds of damped oscillation
    for (let i = 0; i < 180; i++) {
      solver.step(1 / 60);
    }

    const settled = solver.getState();
    expect(Math.abs(settled.x)).toBeLessThan(0.15);
    expect(Math.abs(settled.y)).toBeLessThan(0.15);
  });

  it('responds to external impulse and remains finite even on large dt spikes', () => {
    const solver = new LanyardPhysicsSolver();
    solver.applyImpulse(4.2, -1.1);

    const next = solver.step(5.0); // Simulated tab-switch frame spike
    expect(Number.isFinite(next.x)).toBe(true);
    expect(Number.isFinite(next.rotZ)).toBe(true);
    expect(next.x).toBeGreaterThan(0);
  });
});
