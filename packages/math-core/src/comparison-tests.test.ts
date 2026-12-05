import { describe, expect, it } from 'vitest';
import {
  COMPARISON_TEST_MODELS,
  buildComparisonTestVisualGeometry,
  simulateComparisonTest,
} from './comparison-tests';

describe('Thomas 10.4 Comparison Tests Math Engine', () => {
  it('exposes all 4 canonical Comparison Test models', () => {
    expect(Object.keys(COMPARISON_TEST_MODELS)).toEqual([
      'direct-cosine-p2',
      'limit-rational-p2',
      'direct-log-harmonic',
      'limit-log-zero',
    ]);
  });

  it('computes the Golden Case for Direct Comparison (direct-cosine-p2, k=1, N=10)', () => {
    const res = simulateComparisonTest({
      modelId: 'direct-cosine-p2',
      scaleK: 1.0,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(true);
    expect(res.testType).toBe('direct-comparison');
    // Every step satisfies 0 < a_n <= b_n = 3 / n^2
    for (const step of res.steps) {
      expect(step.inequalityHolds).toBe(true);
      expect(step.an).toBeLessThanOrEqual(step.bn + 1e-4);
    }

    // Benchmark s_10^(b) = 3 * 1.5497677... ≈ 4.6493
    expect(res.partialSumBenchmarkB).toBeCloseTo(4.6493, 4);
    // Target s_10^(a) = ∑_{n=1}^10 (2 + cos n)/n^2 ≈ 3.4164
    expect(res.partialSumTargetA).toBeCloseTo(3.4164, 4);
    // Truncation bound at N=10: 3 / 10 = 0.3000
    expect(res.truncationErrorUpperBound).toBeCloseTo(0.3, 4);
  });

  it('computes Limit Comparison for Rational Series ∑ (2n+1)/(n^3+n+1) vs ∑ 1/n^2 (Thomas Ex. 3)', () => {
    const res = simulateComparisonTest({
      modelId: 'limit-rational-p2',
      scaleK: 1.0,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(true);
    expect(res.testType).toBe('limit-comparison');
    expect(res.limitRatioC).toBeCloseTo(2.0, 4);
    // At n = 10: a_10 = 21 / 1011 ≈ 0.0208, b_10 = 0.0100, ratio a_10/b_10 = 2100/1011 ≈ 2.0772
    expect(res.ratioAtMaxN).toBeCloseTo(2.0772, 4);
    // s_10^(a) ≈ 2.0749
    expect(res.partialSumTargetA).toBeCloseTo(2.0749, 4);
  });

  it('verifies Direct Comparison Divergence for ∑ (1 + ln n)/n >= ∑ 1/n (Theorem 10b)', () => {
    const res = simulateComparisonTest({
      modelId: 'direct-log-harmonic',
      scaleK: 1.0,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(false);
    expect(res.truncationErrorUpperBound).toBeNull();
    for (const step of res.steps) {
      expect(step.inequalityHolds).toBe(true);
      expect(step.an).toBeGreaterThanOrEqual(step.bn - 1e-4);
    }
  });

  it('verifies Limit Comparison Zero-Ratio Case ∑ ln(n)/n^(3/2) vs ∑ 1/n^(5/4) (Theorem 11.2)', () => {
    const res = simulateComparisonTest({
      modelId: 'limit-log-zero',
      scaleK: 1.0,
      maxN: 10,
    });

    expect(res.isConvergent).toBe(true);
    expect(res.limitRatioC).toBe(0);
    expect(res.truncationErrorUpperBound).not.toBeNull();
  });

  it('clamps non-finite inputs safely and generates SVG comparison geometry', () => {
    const res = simulateComparisonTest({
      modelId: 'direct-cosine-p2',
      scaleK: Number.NaN,
      maxN: 500,
    });

    expect(res.scaleK).toBe(1.0);
    expect(res.maxN).toBe(30);

    const geom = buildComparisonTestVisualGeometry(res);
    expect(geom.points).toHaveLength(30);
    expect(geom.targetPolylineD).toContain('M ');
    expect(geom.benchmarkPolylineD).toContain('M ');
  });
});
