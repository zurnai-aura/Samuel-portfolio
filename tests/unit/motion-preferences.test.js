import { describe, expect, it } from 'vitest';
import { getMotionPreference } from '../../src/js/motion-preferences.js';

describe('motion preferences', () => {
  it('reports reduced motion and disables pointer enhancements', () => {
    const matchMedia = (query) => ({ matches: query.includes('prefers-reduced-motion') });

    expect(getMotionPreference(matchMedia)).toEqual({
      reduce: true,
      finePointer: false
    });
  });

  it('enables pointer enhancements only for a fine pointer', () => {
    const matchMedia = (query) => ({ matches: query.includes('pointer: fine') });

    expect(getMotionPreference(matchMedia)).toEqual({
      reduce: false,
      finePointer: true
    });
  });

  it('uses the safest defaults when matchMedia is unavailable', () => {
    expect(getMotionPreference()).toEqual({
      reduce: true,
      finePointer: false
    });
  });
});
