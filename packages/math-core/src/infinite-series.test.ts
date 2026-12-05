import { describe, expect, it } from 'vitest';
import {
  INFINITE_SERIES_MODELS,
  buildInfiniteSeriesVisualGeometry,
  simulateInfiniteSeries,
} from './infinite-series';

describe('Thomas 10.2 Infinite Series Math Engine', () => {
  it('exposes all 4 canonical infinite series models', () => {
    expect(Object.keys(INFINITE_SERIES_MODELS)).toEqual([
      'geometric-series',
      'telescoping-series',
      'harmonic-divergent',
      'nth-term-divergent',
    ]);
  });

  it('computes the Golden Case for Geometric Series (a = 1.0, r = 0.5, N = 15)', () => {
    const res = simulateInfiniteSeries({
      modelId: 'geometric-series',
      scaleA: 1.0,
      paramR: 0.5,
      maxN: 15,
    });

    expect(res.isConvergent).toBe(true);
    expect(res.convergenceStatus).toBe('converges-geometric');
    expect(res.exactSumS).toBeCloseTo(2.0, 4);
    expect(res.limitTermAn).toBe(0);

    // At n = 1: a_1 = 1.0, s_1 = 1.0
    expect(res.terms[0]?.an).toBeCloseTo(1.0, 4);
    expect(res.terms[0]?.sn).toBeCloseTo(1.0, 4);

    // At n = 10: a_10 = 0.5^9 = 1/512 ≈ 0.0020, s_10 = 2(1 - 0.5^10) = 1.9980, R_10 = 0.0020
    const term10 = res.terms[9];
    expect(term10?.n).toBe(10);
    expect(term10?.an).toBeCloseTo(0.002, 4);
    expect(term10?.sn).toBeCloseTo(1.998, 4);
    expect(term10?.truncationError).toBeCloseTo(0.002, 4);

    // Bellman horizon 1 / (1 - 0.5) = 2.0
    expect(res.aiSeriesBridge.bellmanReturnHorizon).toBeCloseTo(2.0, 2);
  });

  it('detects divergence when |r| >= 1 in Geometric Series via Theorem 7', () => {
    const res = simulateInfiniteSeries({
      modelId: 'geometric-series',
      scaleA: 1.0,
      paramR: 1.1,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(false);
    expect(res.theorem7ForcesDivergence).toBe(true);
    expect(res.exactSumS).toBeNull();
  });

  it('computes Telescoping Series partial sums s_n = a * n / (n + 1) -> a', () => {
    const res = simulateInfiniteSeries({
      modelId: 'telescoping-series',
      scaleA: 1.0,
      maxN: 15,
    });

    expect(res.isConvergent).toBe(true);
    expect(res.exactSumS).toBeCloseTo(1.0, 4);
    // At n = 10: s_10 = 10 / 11 ≈ 0.9091, R_10 = 1 / 11 ≈ 0.0909
    expect(res.terms[9]?.sn).toBeCloseTo(0.9091, 4);
    expect(res.terms[9]?.truncationError).toBeCloseTo(0.0909, 4);
  });

  it('Verifies Harmonic Series trap: lim a_n = 0 (Theorem 7 inconclusive) yet series diverges', () => {
    const res = simulateInfiniteSeries({
      modelId: 'harmonic-divergent',
      scaleA: 1.0,
      maxN: 20,
    });

    expect(res.isConvergent).toBe(false);
    expect(res.limitTermAn).toBe(0);
    expect(res.theorem7Inconclusive).toBe(true);
    expect(res.theorem7ForcesDivergence).toBe(false);
    expect(res.exactSumS).toBeNull();
    // s_4 = 1 + 1/2 + 1/3 + 1/4 = 25/12 ≈ 2.0833
    expect(res.terms[3]?.sn).toBeCloseTo(2.0833, 4);
  });

  it('Verifies Theorem 7 (n-th Term Test for Divergence) for a_n = n / (n + 1)', () => {
    const res = simulateInfiniteSeries({
      modelId: 'nth-term-divergent',
      scaleA: 1.0,
      maxN: 15,
    });

    expect(res.isConvergent).toBe(false);
    expect(res.limitTermAn).toBeCloseTo(1.0, 4);
    expect(res.theorem7ForcesDivergence).toBe(true);
    expect(res.exactSumS).toBeNull();
  });

  it('clamps non-finite and out-of-range inputs safely and builds SVG geometry', () => {
    const res = simulateInfiniteSeries({
      modelId: 'geometric-series',
      scaleA: Number.NaN,
      paramR: -5,
      maxN: 500,
    });

    expect(res.scaleA).toBe(1.0);
    expect(res.paramR).toBe(-0.9);
    expect(res.maxN).toBe(40);

    const geom = buildInfiniteSeriesVisualGeometry(res);
    expect(geom.termBars).toHaveLength(40);
    expect(geom.partialSumPolylineD).toContain('M ');
    expect(geom.exactSumLinePy).not.toBeNull();
  });
});

