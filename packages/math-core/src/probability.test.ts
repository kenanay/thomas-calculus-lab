import { describe, it, expect } from 'vitest';
import {
  evaluatePdf,
  evaluateCdf,
  evaluateErf,
  calculateProbabilityStatistics,
  generateProbabilityVisualGeometry,
  calculateProbabilityState
} from './probability';

describe('Thomas 8.9 Probability & Continuous Random Variables', () => {
  it('verifies erf(z) accuracy against Abramowitz & Stegun benchmark values', () => {
    // erf(0) = 0
    expect(evaluateErf(0)).toBeCloseTo(0.0, 6);
    // erf(1 / sqrt(2)) ~ 0.682689492
    expect(evaluateErf(1 / Math.SQRT2)).toBeCloseTo(0.682689, 5);
    // erf(2 / sqrt(2)) = erf(sqrt(2)) ~ 0.954499736
    expect(evaluateErf(Math.SQRT2)).toBeCloseTo(0.954500, 5);
    // erf(-z) = -erf(z)
    expect(evaluateErf(-1.0)).toBeCloseTo(-evaluateErf(1.0), 6);
  });

  it('verifies Golden Case 1: Exponential Distribution (c = 0.5)', () => {
    // f(x) = 0.5 * e^(-0.5x), mu = 1/0.5 = 2.0, sigma = 2.0
    // P(0 <= X <= 2) = 1 - e^(-1) ~ 0.6321205588
    const stats = calculateProbabilityStatistics('exponential', 0.5, 0.0, 2.0);

    expect(stats.mean).toBeCloseTo(2.0, 6);
    expect(stats.variance).toBeCloseTo(4.0, 6);
    expect(stats.standardDeviation).toBeCloseTo(2.0, 6);
    expect(stats.intervalProbability).toBeCloseTo(1.0 - Math.exp(-1.0), 5);
    expect(stats.cdfA).toBeCloseTo(0.0, 6);
    expect(stats.cdfB).toBeCloseTo(1.0 - Math.exp(-1.0), 5);

    // Negative x yields 0 density
    expect(evaluatePdf('exponential', 0.5, -1.0)).toBe(0);
    expect(evaluateCdf('exponential', 0.5, -1.0)).toBe(0);
  });

  it('verifies Golden Case 2: Uniform Distribution on [0, 4]', () => {
    // f(x) = 1/4 = 0.25 on [0, 4]
    // mu = 4/2 = 2.0, Var = 16/12 = 4/3 ~ 1.333333
    // P(1 <= X <= 3) = (3 - 1)/4 = 0.500000
    const stats = calculateProbabilityStatistics('uniform', 4.0, 1.0, 3.0);

    expect(stats.mean).toBeCloseTo(2.0, 6);
    expect(stats.variance).toBeCloseTo(4.0 / 3.0, 6);
    expect(stats.standardDeviation).toBeCloseTo(Math.sqrt(4.0 / 3.0), 5);
    expect(stats.intervalProbability).toBeCloseTo(0.5, 6);

    // Outside bounds
    expect(evaluatePdf('uniform', 4.0, -0.5)).toBe(0);
    expect(evaluatePdf('uniform', 4.0, 4.5)).toBe(0);
    expect(evaluateCdf('uniform', 4.0, -1.0)).toBe(0);
    expect(evaluateCdf('uniform', 4.0, 5.0)).toBe(1.0);
  });

  it('verifies Golden Case 3: Standard Normal Distribution (mu = 0, sigma = 1)', () => {
    // Empirical 68-95-99.7 rule:
    // P(-1 <= X <= 1) ~ 0.682689
    // P(-2 <= X <= 2) ~ 0.954500
    // P(-3 <= X <= 3) ~ 0.997300
    const stats1 = calculateProbabilityStatistics('normal', 1.0, -1.0, 1.0);
    expect(stats1.mean).toBe(0.0);
    expect(stats1.variance).toBe(1.0);
    expect(stats1.standardDeviation).toBe(1.0);
    expect(stats1.intervalProbability).toBeCloseTo(0.682689, 4);

    const stats2 = calculateProbabilityStatistics('normal', 1.0, -2.0, 2.0);
    expect(stats2.intervalProbability).toBeCloseTo(0.954500, 4);

    const stats3 = calculateProbabilityStatistics('normal', 1.0, -3.0, 3.0);
    expect(stats3.intervalProbability).toBeCloseTo(0.997300, 4);

    // Peak density at x = 0: 1 / sqrt(2pi) ~ 0.398942
    expect(evaluatePdf('normal', 1.0, 0.0)).toBeCloseTo(1.0 / Math.sqrt(2 * Math.PI), 5);
    // Symmetry: F(0) = 0.5
    expect(evaluateCdf('normal', 1.0, 0.0)).toBeCloseTo(0.5, 6);
  });

  it('verifies Golden Case 4: Triangular Linear Ramp Distribution (H = 3)', () => {
    // f(x) = 2x / 9 on [0, 3]
    // mu = (2/3) * 3 = 2.0
    // Var = 9 / 18 = 0.5, sigma = sqrt(0.5) ~ 0.707107
    // P(0 <= X <= 2) = (2^2) / 9 = 4/9 ~ 0.444444
    // P(0 <= X <= 3) = 1.0
    const stats = calculateProbabilityStatistics('triangular-ramp', 3.0, 0.0, 2.0);

    expect(stats.mean).toBeCloseTo(2.0, 6);
    expect(stats.variance).toBeCloseTo(0.5, 6);
    expect(stats.standardDeviation).toBeCloseTo(Math.SQRT1_2, 5);
    expect(stats.intervalProbability).toBeCloseTo(4.0 / 9.0, 5);

    const fullStats = calculateProbabilityStatistics('triangular-ramp', 3.0, 0.0, 3.0);
    expect(fullStats.intervalProbability).toBeCloseTo(1.0, 6);
  });

  it('generates valid visual geometry with non-empty curve points and shaded SVG path', () => {
    const geom = generateProbabilityVisualGeometry('exponential', 0.5, 0.0, 2.0);

    expect(geom.pdfCurvePoints.length).toBeGreaterThan(100);
    expect(geom.cdfCurvePoints.length).toBeGreaterThan(100);
    expect(geom.shadedAreaPath).toContain('M ');
    expect(geom.shadedAreaPath).toContain(' Z');
    expect(geom.maxCdfY).toBe(1.0);
    expect(geom.maxPdfY).toBeGreaterThan(0.5);
  });

  it('bundles complete synchronized state with distribution configuration', () => {
    const full = calculateProbabilityState('uniform', 4.0, 1.0, 3.0);

    expect(full.distConfig.id).toBe('uniform');
    expect(full.stats.intervalProbability).toBeCloseTo(0.5, 6);
    expect(full.geometry.pdfCurvePoints.length).toBeGreaterThan(50);
  });
});
