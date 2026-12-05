import { describe, expect, it } from 'vitest';
import {
  INTEGRAL_TEST_MODELS,
  buildIntegralTestVisualGeometry,
  simulateIntegralTest,
} from './integral-test';

describe('Thomas 10.3 The Integral Test Math Engine', () => {
  it('exposes all 4 canonical Integral Test models', () => {
    expect(Object.keys(INTEGRAL_TEST_MODELS)).toEqual([
      'p-series',
      'atan-cauchy',
      'log-harmonic',
      'exp-damped',
    ]);
  });

  it('computes the Golden Case for p-Series (p = 2.0, n = 10 — Thomas Example 6)', () => {
    const res = simulateIntegralTest({
      modelId: 'p-series',
      paramP: 2.0,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(true);
    expect(res.improperIntegralFrom1).toBeCloseTo(1.0, 4); // ∫_1^∞ x^(-2) dx = 1

    // s_10 = ∑_{k=1}^10 1/k^2 ≈ 1.5498
    expect(res.partialSumSn).toBeCloseTo(1.5498, 4);

    // Remainder bounds at n = 10: 1/11 ≤ R_10 ≤ 1/10 -> [0.0909, 0.1000]
    expect(res.remainderLowerBound).toBeCloseTo(0.0909, 4);
    expect(res.remainderUpperBound).toBeCloseTo(0.1, 4);

    // Sum bounds: s_10 + 1/11 ≈ 1.6407 ≤ S ≤ s_10 + 1/10 ≈ 1.6498
    expect(res.sumLowerBound).toBeCloseTo(1.6407, 4);
    expect(res.sumUpperBound).toBeCloseTo(1.6498, 4);
    expect(res.sumMidpointEstimate).toBeCloseTo(1.6453, 3);
  });

  it('detects p-Series divergence when p <= 1 (e.g., p = 1.0 or p = 0.5)', () => {
    const res = simulateIntegralTest({
      modelId: 'p-series',
      paramP: 1.0,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(false);
    expect(res.improperIntegralFrom1).toBeNull();
    expect(res.remainderLowerBound).toBeNull();
    expect(res.sumUpperBound).toBeNull();
  });

  it('computes Arctangent Series ∑ 1/(n^2 + 1) tail integral bounds (Thomas Ex. 4)', () => {
    const res = simulateIntegralTest({
      modelId: 'atan-cauchy',
      paramP: 1.0,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(true);
    // ∫_1^∞ dx/(x^2+1) = π/2 - π/4 = π/4 ≈ 0.7854
    expect(res.improperIntegralFrom1).toBeCloseTo(0.7854, 4);
    expect(res.sumLowerBound).not.toBeNull();
    expect(res.sumUpperBound).not.toBeNull();
  });

  it('verifies Logarithmic Series ∑ 1/[(n+1)ln(n+1)] divergence via ∫ dx/[(x+1)ln(x+1)] = ∞', () => {
    const res = simulateIntegralTest({
      modelId: 'log-harmonic',
      paramP: 1.0,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(false);
    expect(res.improperIntegralFrom1).toBeNull();
  });

  it('computes Exponentially Damped Series ∑ n*e^(-n) convergence (Thomas Ex. 5)', () => {
    const res = simulateIntegralTest({
      modelId: 'exp-damped',
      paramP: 1.0,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(true);
    // ∫_1^∞ x*e^(-x) dx = 2*e^(-1) ≈ 0.7358
    expect(res.improperIntegralFrom1).toBeCloseTo(0.7358, 4);
  });

  it('clamps non-finite inputs safely and generates SVG curve + rectangle geometry', () => {
    const res = simulateIntegralTest({
      modelId: 'p-series',
      paramP: Number.NaN,
      maxN: 500,
    });

    expect(res.paramP).toBe(2.0);
    expect(res.maxN).toBe(30);

    const geom = buildIntegralTestVisualGeometry(res);
    expect(geom.boxes).toHaveLength(30);
    expect(geom.curvePathD).toContain('M ');
  });
});

