import { describe, expect, it } from 'vitest';
import {
  RATIO_ROOT_MODELS,
  buildRatioRootVisualGeometry,
  simulateRatioRootTest,
} from './ratio-root-tests';

describe('Thomas 10.5 Absolute Convergence, Ratio Test, and Root Test Math Engine', () => {
  it('exposes all 4 canonical Ratio & Root Test models', () => {
    expect(Object.keys(RATIO_ROOT_MODELS)).toEqual([
      'ratio-factorial-exp',
      'ratio-poly-exp',
      'root-nth-power',
      'inconclusive-p-series',
    ]);
  });

  it('computes the Golden Case for Ratio Test on Factorial-Exponential ∑ x^n / n! (x=2, N=10)', () => {
    const res = simulateRatioRootTest({
      modelId: 'ratio-factorial-exp',
      paramX: 2.0,
      maxN: 10,
    });

    expect(res.verdict).toBe('absolutely-convergent');
    expect(res.isConvergent).toBe(true);
    expect(res.isTestConclusive).toBe(true);
    expect(res.limitRho).toBe(0);
    // At n = 10, x = 2: s_10 = ∑_{n=1}^10 2^n / n! = e^2 - 1 - R_10 ≈ 6.3890
    expect(res.signedPartialSumAtMaxN).toBeCloseTo(6.389, 3);
    expect(res.absPartialSumAtMaxN).toBeCloseTo(6.389, 3);
    // Ratio r_10 = |a_11 / a_10| = 2 / 11 ≈ 0.1818
    expect(res.ratioAtMaxN).toBeCloseTo(0.1818, 4);
  });

  it('verifies Absolute Convergence (Theorem 12 & 13) for Alternating Polynomial-Exponential ∑ (-1)^(n-1) n^2 x^n', () => {
    const convRes = simulateRatioRootTest({
      modelId: 'ratio-poly-exp',
      paramX: 0.5,
      maxN: 10,
    });

    expect(convRes.limitRho).toBeCloseTo(0.5, 4);
    expect(convRes.verdict).toBe('absolutely-convergent');
    expect(convRes.isConvergent).toBe(true);
    // r_10 = (11/10)^2 * 0.5 = 1.21 * 0.5 = 0.6050
    expect(convRes.ratioAtMaxN).toBeCloseTo(0.605, 4);
    // Signed partial sum is strictly smaller in magnitude than absolute partial sum
    expect(Math.abs(convRes.signedPartialSumAtMaxN)).toBeLessThan(
      convRes.absPartialSumAtMaxN
    );

    const divRes = simulateRatioRootTest({
      modelId: 'ratio-poly-exp',
      paramX: 1.2,
      maxN: 10,
    });
    expect(divRes.limitRho).toBeCloseTo(1.2, 4);
    expect(divRes.verdict).toBe('divergent');
    expect(divRes.isConvergent).toBe(false);
  });

  it('computes the Root Test (Theorem 14) for ∑ (x·n / (2n + 1))^n (Thomas Ex. 4)', () => {
    const res = simulateRatioRootTest({
      modelId: 'root-nth-power',
      paramX: 1.0,
      maxN: 10,
    });

    expect(res.limitRho).toBeCloseTo(0.5, 4);
    expect(res.verdict).toBe('absolutely-convergent');
    // At n = 10, x = 1: q_10 = |a_10|^(1/10) = 10 / 21 ≈ 0.4762
    expect(res.rootAtMaxN).toBeCloseTo(0.4762, 4);
    // s_10 = ∑_{n=1}^10 (n / (2n + 1))^n ≈ 0.6492
    expect(res.signedPartialSumAtMaxN).toBeCloseTo(0.6492, 4);
  });

  it('demonstrates the ρ = 1 Inconclusive Trap on p-series ∑ 1/n^p (Theorem 13.3 & 14.3)', () => {
    const p2 = simulateRatioRootTest({
      modelId: 'inconclusive-p-series',
      paramX: 2.0,
      maxN: 10,
    });
    expect(p2.limitRho).toBe(1.0);
    expect(p2.isTestConclusive).toBe(false);
    expect(p2.verdict).toBe('inconclusive-convergent');
    expect(p2.isConvergent).toBe(true);

    const p1 = simulateRatioRootTest({
      modelId: 'inconclusive-p-series',
      paramX: 1.0,
      maxN: 10,
    });
    expect(p1.limitRho).toBe(1.0);
    expect(p1.isTestConclusive).toBe(false);
    expect(p1.verdict).toBe('inconclusive-divergent');
    expect(p1.isConvergent).toBe(false);
  });

  it('clamps non-finite inputs safely and generates SVG ratio/root geometry', () => {
    const res = simulateRatioRootTest({
      modelId: 'ratio-factorial-exp',
      paramX: Number.NaN,
      maxN: 999,
    });

    expect(res.paramX).toBe(2.0);
    expect(res.maxN).toBe(25);

    const geom = buildRatioRootVisualGeometry(res);
    expect(geom.points).toHaveLength(25);
    expect(geom.ratioPolylineD).toContain('M ');
    expect(geom.rootPolylineD).toContain('M ');
  });
});
