import { describe, expect, it } from 'vitest';
import { meanLilith } from './lilith';

// Swiss Ephemeris 2.10, swe.calc_ut(jd, MEAN_APOG) at 12:00 UT.
const SWISS: [string, number][] = [
  ['1900-01-01', 154.3888],
  ['1961-08-04', 140.4992],
  ['1987-03-15', 102.5405],
  ['2000-01-01', 263.4643],
  ['2026-12-01', 278.6787],
];

describe('mean Lilith', () => {
  for (const [day, lon] of SWISS) {
    it(`matches Swiss Ephemeris on ${day}`, () => {
      const d = Math.abs(((meanLilith(new Date(`${day}T12:00:00Z`)) - lon + 540) % 360) - 180);
      expect(d).toBeLessThan(0.15);
    });
  }
});
