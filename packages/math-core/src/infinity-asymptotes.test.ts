import {describe, expect, it} from 'vitest';

import {
  evaluateInfinityAsymptotes,
  evaluateStableNormalization,
  evaluateVerticalAsymptote,
  INFINITY_ASYMPTOTE_CATALOG,
  sampleInfinityAsymptoteCurve
} from './infinity-asymptotes';

describe('infinity and asymptote math core', () => {
  it('approaches the horizontal asymptote y=1 on both ends', () => {
    const near = evaluateInfinityAsymptotes('shifted-reciprocal', 10);
    const far = evaluateInfinityAsymptotes('shifted-reciprocal', 100);

    expect(far.positive.functionValue).toBeCloseTo(1 + 1 / 98, 12);
    expect(far.negative.functionValue).toBeCloseTo(1 - 1 / 102, 12);
    expect(far.positive.asymptoteValue).toBe(1);
    expect(far.positive.absoluteError).toBeLessThan(near.positive.absoluteError);
    expect(far.negative.absoluteError).toBeLessThan(near.negative.absoluteError);
  });

  it('uses the ratio of leading coefficients for equal-degree rational functions', () => {
    const result = evaluateInfinityAsymptotes('equal-degree-rational', 10_000);
    expect(result.endAsymptote).toEqual({kind: 'horizontal', value: 3});
    expect(result.positive.functionValue).toBeCloseTo(3, 3);
    expect(result.negative.functionValue).toBeCloseTo(3, 3);
  });

  it('detects zero horizontal asymptote when numerator degree is smaller', () => {
    const result = evaluateInfinityAsymptotes('lower-degree-rational', 10_000);
    expect(result.positive.functionValue).toBeCloseTo(0, 3);
    expect(result.negative.functionValue).toBeCloseTo(0, 3);
  });

  it('tracks the oblique asymptote after polynomial division', () => {
    const result = evaluateInfinityAsymptotes('slant-rational', 100);
    expect(result.endAsymptote).toEqual({kind: 'oblique', slope: 0.5, intercept: 1});
    expect(result.positive.asymptoteValue).toBe(51);
    expect(result.positive.absoluteError).toBeCloseTo(1 / 196, 12);
    expect(result.negative.absoluteError).toBeCloseTo(1 / 204, 12);
  });

  it('keeps the signs of the one-sided infinite limits at x=2 distinct', () => {
    const result = evaluateVerticalAsymptote('shifted-reciprocal', 0.01);
    expect(result).not.toBeNull();
    expect(result!.leftDirection).toBe('negative-infinity');
    expect(result!.rightDirection).toBe('positive-infinity');
    expect(result!.leftValue).toBeLessThan(-90);
    expect(result!.rightValue).toBeGreaterThan(100);
    expect(evaluateVerticalAsymptote('equal-degree-rational', 0.01)).toBeNull();
  });

  it('samples graph branches without NaN, infinity, or a bridge across x=2', () => {
    const points = sampleInfinityAsymptoteCurve('slant-rational', -8, 8, 241, 12);
    expect(points.some((point) => point === null)).toBe(true);
    for (const point of points) {
      if (point !== null) {
        expect(Number.isFinite(point.x)).toBe(true);
        expect(Number.isFinite(point.y)).toBe(true);
        expect(Math.abs(point.x - 2)).toBeGreaterThan(0.04);
      }
    }
  });

  it('prevents Softmax overflow by subtracting the maximum logit', () => {
    const result = evaluateStableNormalization([1000, 999, 998]);
    expect(result.naiveCalculationIsFinite).toBe(false);
    expect(result.shiftedLogits).toEqual([0, -1, -2]);
    expect(result.probabilities[0]).toBeCloseTo(0.66524096, 7);
    expect(result.probabilities[1]).toBeCloseTo(0.24472847, 7);
    expect(result.probabilities[2]).toBeCloseTo(0.09003057, 7);
    expect(result.probabilitySum).toBeCloseTo(1, 12);
  });

  it('rejects non-finite and invalid controls', () => {
    expect(() => evaluateInfinityAsymptotes('shifted-reciprocal', 0)).toThrow(RangeError);
    expect(() => evaluateVerticalAsymptote('shifted-reciprocal', Number.NaN)).toThrow(RangeError);
    expect(() => evaluateStableNormalization([])).toThrow(RangeError);
    expect(() => evaluateStableNormalization([1, Number.POSITIVE_INFINITY])).toThrow(RangeError);
    expect(Object.keys(INFINITY_ASYMPTOTE_CATALOG)).toHaveLength(4);
  });
});
