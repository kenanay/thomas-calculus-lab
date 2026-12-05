import { describe, expect, it } from 'vitest';
import {
  TAYLOR_CONVERGENCE_MODELS,
  buildTaylorConvergenceVisualGeometry,
  simulateTaylorConvergence,
} from './taylor-convergence';

describe('taylor-convergence (Thomas 10.9 Convergence of Taylor Series)', () => {
  it('exposes all 4 canonical Taylor Remainder & Convergence models with bilingual metadata', () => {
    expect(Object.keys(TAYLOR_CONVERGENCE_MODELS)).toEqual([
      'remainder-exp',
      'remainder-sin',
      'remainder-cos',
      'cauchy-nonanalytic-trap',
    ]);
    expect(TAYLOR_CONVERGENCE_MODELS['remainder-exp'].convergesToFunction).toBe(true);
    expect(TAYLOR_CONVERGENCE_MODELS['cauchy-nonanalytic-trap'].convergesToFunction).toBe(false);
  });

  it('verifies Golden Case 1: Exponential Remainder Bound (Theorems 23 & 24) at x = 1.0, n = 6', () => {
    const res = simulateTaylorConvergence({
      modelId: 'remainder-exp',
      xValue: 1.0,
      orderN: 6,
    });

    expect(res.convergesToFunction).toBe(true);
    expect(res.derivativeBoundM).toBeCloseTo(Math.E, 6);
    expect(res.polynomialAtN).toBeCloseTo(1957 / 720, 6);
    expect(res.trueAbsErrorAtN).toBeCloseTo(0.00022627, 6);
    expect(res.theorem24BoundAtN).toBeCloseTo(Math.E / 5040, 6);
    expect(res.trueAbsErrorAtN).toBeLessThanOrEqual(res.theorem24BoundAtN!);
    // Lagrange intermediate point c in (0, 1)
    expect(res.lagrangeMidpointC).not.toBeNull();
    expect(res.lagrangeMidpointC!).toBeGreaterThan(0);
    expect(res.lagrangeMidpointC!).toBeLessThan(1);
    expect(res.lagrangeMidpointC!).toBeCloseTo(0.1314, 3);
  });

  it('verifies Golden Case 2: Sine and Cosine Remainder Bounds (M = 1) at x = 1.0, n = 6', () => {
    const sinRes = simulateTaylorConvergence({
      modelId: 'remainder-sin',
      xValue: 1.0,
      orderN: 6,
    });
    expect(sinRes.derivativeBoundM).toBe(1.0);
    expect(sinRes.trueAbsErrorAtN).toBeCloseTo(0.00019568, 6);
    expect(sinRes.theorem24BoundAtN).toBeCloseTo(1 / 5040, 6);
    expect(sinRes.trueAbsErrorAtN).toBeLessThanOrEqual(sinRes.theorem24BoundAtN!);

    const cosRes = simulateTaylorConvergence({
      modelId: 'remainder-cos',
      xValue: 1.0,
      orderN: 6,
    });
    expect(cosRes.derivativeBoundM).toBe(1.0);
    expect(cosRes.trueAbsErrorAtN).toBeLessThanOrEqual(cosRes.theorem24BoundAtN!);
  });

  it('verifies Cauchy non-analytic counterexample f(x) = e^(-1/x^2) where P_n(x) = 0 but R_n(x) != 0', () => {
    const cauchy = simulateTaylorConvergence({
      modelId: 'cauchy-nonanalytic-trap',
      xValue: 1.0,
      orderN: 8,
    });
    expect(cauchy.convergesToFunction).toBe(false);
    expect(cauchy.polynomialAtN).toBe(0);
    expect(cauchy.trueAbsErrorAtN).toBeCloseTo(Math.exp(-1), 6);
    expect(cauchy.theorem24BoundAtN).toBeNull();
  });

  it('clamps non-finite inputs and builds deterministic SVG geometry', () => {
    const res = simulateTaylorConvergence({
      modelId: 'remainder-exp',
      xValue: Number.NaN,
      orderN: 99,
    });
    expect(res.xValue).toBe(-1.5);
    expect(res.orderN).toBe(10);

    const geom = buildTaylorConvergenceVisualGeometry(res);
    expect(geom.width).toBe(640);
    expect(geom.height).toBe(260);
    expect(geom.points).toHaveLength(11);
    expect(geom.trueErrorPolylineD).toContain('M');
    expect(geom.boundErrorPolylineD).toContain('M');
  });
});

