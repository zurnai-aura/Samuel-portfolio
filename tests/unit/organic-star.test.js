import { describe, expect, test } from 'vitest';
import { getOrganicStarRadius } from '../../src/js/three/organic-star-shape.js';

describe('organic star silhouette', () => {
  test('forms five deliberate rounded points without sharp radius jumps', () => {
    const samples = Array.from({ length: 360 }, (_, index) => (
      getOrganicStarRadius((index / 360) * Math.PI * 2)
    ));
    const localPeaks = samples.filter((radius, index) => {
      const previous = samples[(index + samples.length - 1) % samples.length];
      const next = samples[(index + 1) % samples.length];
      return radius > previous && radius > next;
    });
    const largestJump = Math.max(...samples.map((radius, index) => (
      Math.abs(radius - samples[(index + 1) % samples.length])
    )));

    expect(localPeaks).toHaveLength(5);
    expect(Math.max(...samples) - Math.min(...samples)).toBeGreaterThan(0.28);
    expect(largestJump).toBeLessThan(0.03);
  });
});
