import { describe, expect, it } from 'vitest';
import { calculateManifestoWordProgress } from './editorialScroll';

describe('calculateManifestoWordProgress', () => {
  it('reveals earlier words before later words as scroll progress increases', () => {
    const firstWordMid = calculateManifestoWordProgress(0, 20, 0.35);
    const lastWordMid = calculateManifestoWordProgress(19, 20, 0.35);

    expect(firstWordMid).toBeGreaterThan(lastWordMid);
    expect(firstWordMid).toBe(1);
    expect(lastWordMid).toBe(0);
  });

  it('clamps output cleanly to [0, 1] at scroll extremes', () => {
    expect(calculateManifestoWordProgress(5, 20, -0.5)).toBe(0);
    expect(calculateManifestoWordProgress(5, 20, 1.5)).toBe(1);
    expect(calculateManifestoWordProgress(0, 0, 0.5)).toBe(1);
  });
});
