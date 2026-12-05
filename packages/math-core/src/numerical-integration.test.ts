import { describe, it, expect } from 'vitest';
import {
  NUMERICAL_INTEGRATION_MODELS,
  computeTrapezoidalRule,
  computeSimpsonsRule,
  computeMidpointRule,
  calculateTheoreticalErrorBounds,
  generateConvergenceSeries,
  generateVisualGeometry,
  calculateNumericalIntegrationState
} from './numerical-integration';

describe('Thomas 8.7 Numerical Integration Math Core', () => {
  it('Model 1: Reciprocal function 1/x on [1, 2] matches Thomas Example 1 golden values', () => {
    const model = NUMERICAL_INTEGRATION_MODELS['reciprocal-function'];
    expect(model.exactValue).toBeCloseTo(0.693147, 5);

    const t4 = computeTrapezoidalRule('reciprocal-function', 1, 2, 4);
    expect(t4.value).toBeCloseTo(0.697025, 5); // Thomas s. 496: 0.6970

    const s4 = computeSimpsonsRule('reciprocal-function', 1, 2, 4);
    expect(s4.value).toBeCloseTo(0.693254, 5); // Thomas s. 501: 0.69325

    const m4 = computeMidpointRule('reciprocal-function', 1, 2, 4);
    expect(m4.value).toBeCloseTo(0.691220, 5);

    // Bounds check
    const bounds = calculateTheoreticalErrorBounds('reciprocal-function', 1, 2, 4);
    const errT = Math.abs(t4.value - model.exactValue);
    const errS = Math.abs(s4.value - model.exactValue);
    expect(errT).toBeLessThanOrEqual(bounds.trapezoidBound);
    expect(errS).toBeLessThanOrEqual(bounds.simpsonBound);
  });

  it('Model 2: Sine function on [0, pi] evaluates to exact value 2.0', () => {
    const model = NUMERICAL_INTEGRATION_MODELS['trigonometric-sine'];
    expect(model.exactValue).toBe(2.0);

    const t4 = computeTrapezoidalRule('trigonometric-sine', 0, Math.PI, 4);
    expect(t4.value).toBeCloseTo(1.896119, 4);

    const s4 = computeSimpsonsRule('trigonometric-sine', 0, Math.PI, 4);
    expect(s4.value).toBeCloseTo(2.004560, 4);

    // High n convergence check
    const s16 = computeSimpsonsRule('trigonometric-sine', 0, Math.PI, 16);
    expect(s16.value).toBeCloseTo(2.000017, 5);
  });

  it('Model 3: Gaussian error function kernel e^(-x^2) on [0, 1]', () => {
    const model = NUMERICAL_INTEGRATION_MODELS['gaussian-error'];
    expect(model.exactValue).toBeCloseTo(0.746824, 5);

    const t4 = computeTrapezoidalRule('gaussian-error', 0, 1, 4);
    expect(t4.value).toBeCloseTo(0.742984, 4);

    const s4 = computeSimpsonsRule('gaussian-error', 0, 1, 4);
    expect(s4.value).toBeCloseTo(0.746855, 4);

    const s20 = computeSimpsonsRule('gaussian-error', 0, 1, 20);
    expect(s20.value).toBeCloseTo(0.746824, 6);
  });

  it('Model 4: Cubic polynomial exactness property of Simpson Rule (f^(4) = 0)', () => {
    const model = NUMERICAL_INTEGRATION_MODELS['cubic-polynomial-exact'];
    expect(model.exactValue).toBeCloseTo(14 / 3, 6);

    // Even with minimal n = 2, Simpson rule gives EXACT analytical result for cubic polynomial
    const s2 = computeSimpsonsRule('cubic-polynomial-exact', 0, 2, 2);
    expect(s2.value).toBeCloseTo(14 / 3, 10);

    const bounds = calculateTheoreticalErrorBounds('cubic-polynomial-exact', 0, 2, 2);
    expect(bounds.simpsonBound).toBe(0);

    // Trapezoid does NOT give exact result
    const t2 = computeTrapezoidalRule('cubic-polynomial-exact', 0, 2, 2);
    expect(Math.abs(t2.value - 14 / 3)).toBeGreaterThan(0.1);
  });

  it('enforces even n in Simpson Rule and handles odd n gracefully', () => {
    const s3 = computeSimpsonsRule('reciprocal-function', 1, 2, 3);
    // odd n=3 should be adjusted to even n=4
    expect(s3.evenN).toBe(4);
    expect(s3.value).toBeCloseTo(0.693254, 5);
  });

  it('generates convergence error series with expected O(h^2) and O(h^4) properties', () => {
    const series = generateConvergenceSeries('reciprocal-function', 1, 2, [4, 8, 16]);
    expect(series).toHaveLength(3);

    const s0 = series[0]!;
    const s1 = series[1]!;

    // Error for n=8 should be ~1/4 of n=4 for trapezoid (O(h^2))
    const ratioTrap = s0.trapezoidError / s1.trapezoidError;
    expect(ratioTrap).toBeGreaterThan(3.5);
    expect(ratioTrap).toBeLessThan(4.5);

    // Error for n=8 should be ~1/16 of n=4 for Simpson (O(h^4))
    const ratioSimp = s0.simpsonError / s1.simpsonError;
    expect(ratioSimp).toBeGreaterThan(14.0);
    expect(ratioSimp).toBeLessThan(18.0);
  });

  it('generates visual geometry shapes for SVG display', () => {
    const geom = generateVisualGeometry('reciprocal-function', 1, 2, 4);
    expect(geom.curvePoints.length).toBeGreaterThan(100);
    expect(geom.trapezoids).toHaveLength(4);
    expect(geom.parabolicStrips).toHaveLength(2); // 4 / 2 = 2 strips
    expect(geom.maxY).toBeGreaterThan(geom.minY);
  });

  it('calculates full reactive state for UI studio', () => {
    const state = calculateNumericalIntegrationState('reciprocal-function', 1, 2, 4);
    expect(state.modelId).toBe('reciprocal-function');
    expect(state.trapezoid.value).toBeCloseTo(0.697025, 5);
    expect(state.simpson.value).toBeCloseTo(0.693254, 5);
    expect(state.midpoint.value).toBeCloseTo(0.691220, 5);
    expect(state.convergenceData.length).toBeGreaterThan(0);
  });
});
