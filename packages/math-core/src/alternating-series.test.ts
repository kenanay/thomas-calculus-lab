import { describe, expect, it } from 'vitest';
import {
  ALTERNATING_SERIES_MODELS,
  buildAlternatingVisualGeometry,
  simulateAlternatingSeries,
} from './alternating-series';

describe('Thomas 10.6 Alternating Series and Conditional Convergence Math Engine', () => {
  it('exposes all 4 canonical Alternating Series models', () => {
    expect(Object.keys(ALTERNATING_SERIES_MODELS)).toEqual([
      'alt-harmonic',
      'alt-p-series',
      'alt-leibniz-pi4',
      'alt-nonmonotonic-trap',
    ]);
  });

  it('computes the Golden Case for Alternating Harmonic Series ∑ (-1)^(n-1)/n = ln 2 (k=1, N=10)', () => {
    const res = simulateAlternatingSeries({
      modelId: 'alt-harmonic',
      paramP: 1.0,
      maxN: 10,
    });

    expect(res.convergenceClass).toBe('conditionally-convergent');
    expect(res.isConvergent).toBe(true);
    expect(res.leibnizConditionsHold).toBe(true);
    expect(res.exactLimitL).toBeCloseTo(0.6931, 4);
    // s_10 = 1627 / 2520 ≈ 0.6456
    expect(res.partialSumAtMaxN).toBeCloseTo(0.6456, 4);
    // True error |ln 2 - s_10| ≈ 0.0475 <= u_11 = 1/11 ≈ 0.0909
    expect(res.trueErrorAtMaxN).toBeCloseTo(0.0475, 4);
    expect(res.theorem16ErrorBound).toBeCloseTo(0.0909, 4);
    expect(res.trueErrorAtMaxN!).toBeLessThanOrEqual(res.theorem16ErrorBound!);
  });

  it('distinguishes Conditional (p <= 1) vs Absolute Convergence (p > 1) on Alternating p-series', () => {
    const absRes = simulateAlternatingSeries({
      modelId: 'alt-p-series',
      paramP: 2.0,
      maxN: 10,
    });

    expect(absRes.convergenceClass).toBe('absolutely-convergent');
    // Exact limit pi^2 / 12 ≈ 0.8225
    expect(absRes.exactLimitL).toBeCloseTo(0.8225, 4);
    // s_10 ≈ 0.8180, |L - s_10| ≈ 0.0045 <= u_11 = 1/121 ≈ 0.0083
    expect(absRes.partialSumAtMaxN).toBeCloseTo(0.818, 4);
    expect(absRes.theorem16ErrorBound).toBeCloseTo(0.0083, 4);

    const condRes = simulateAlternatingSeries({
      modelId: 'alt-p-series',
      paramP: 0.5,
      maxN: 10,
    });
    expect(condRes.convergenceClass).toBe('conditionally-convergent');
    expect(condRes.isConvergent).toBe(true);
  });

  it('computes Gregory-Leibniz pi/4 Series ∑ (-1)^(n-1)/(2n-1) at N=10', () => {
    const res = simulateAlternatingSeries({
      modelId: 'alt-leibniz-pi4',
      paramP: 1.0,
      maxN: 10,
    });

    expect(res.convergenceClass).toBe('conditionally-convergent');
    expect(res.exactLimitL).toBeCloseTo(0.7854, 4);
    // s_10 ≈ 0.7605, |pi/4 - s_10| ≈ 0.0249 <= u_11 = 1/21 ≈ 0.0476
    expect(res.partialSumAtMaxN).toBeCloseTo(0.7605, 4);
    expect(res.theorem16ErrorBound).toBeCloseTo(0.0476, 4);
  });

  it('detects Condition 2 violation on Nonmonotonic Alternating Series (Thomas Ex. 2)', () => {
    const res = simulateAlternatingSeries({
      modelId: 'alt-nonmonotonic-trap',
      paramP: 1.0,
      maxN: 10,
    });

    expect(res.cond1Positive).toBe(true);
    expect(res.cond3LimitZero).toBe(true);
    expect(res.cond2Nonincreasing).toBe(false);
    expect(res.leibnizConditionsHold).toBe(false);
    expect(res.isConvergent).toBe(false);
    expect(res.convergenceClass).toBe('divergent');
    expect(res.theorem16ErrorBound).toBeNull();
  });

  it('clamps non-finite inputs safely and generates SVG zigzag geometry', () => {
    const res = simulateAlternatingSeries({
      modelId: 'alt-harmonic',
      paramP: Number.NaN,
      maxN: 999,
    });

    expect(res.paramP).toBe(1.0);
    expect(res.maxN).toBe(24);

    const geom = buildAlternatingVisualGeometry(res);
    expect(geom.points).toHaveLength(24);
    expect(geom.zigzagPolylineD).toContain('M ');
    expect(geom.oddUpperEnvelopeD).toContain('M ');
    expect(geom.evenLowerEnvelopeD).toContain('M ');
  });
});

