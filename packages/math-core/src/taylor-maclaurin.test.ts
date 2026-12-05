import { describe, expect, it } from 'vitest';
import {
  TAYLOR_MACLAURIN_MODELS,
  buildTaylorMaclaurinVisualGeometry,
  evaluateTaylorCoefficientAtOrder,
  evaluateTaylorPolynomialAtX,
  evaluateTaylorTargetFunction,
  simulateTaylorMaclaurin,
} from './taylor-maclaurin';

describe('taylor-maclaurin (Thomas 10.8 Taylor and Maclaurin Series)', () => {
  it('exposes all 4 canonical Taylor and Maclaurin models with bilingual metadata', () => {
    expect(Object.keys(TAYLOR_MACLAURIN_MODELS)).toEqual([
      'maclaurin-exp',
      'maclaurin-sin',
      'maclaurin-cos',
      'shifted-taylor-invx',
    ]);
    expect(TAYLOR_MACLAURIN_MODELS['maclaurin-exp'].centerA).toBe(0);
    expect(TAYLOR_MACLAURIN_MODELS['shifted-taylor-invx'].centerA).toBe(2);
  });

  it('verifies Golden Case 1: Maclaurin series for e^x at x = 1.0, order n = 6', () => {
    const res = simulateTaylorMaclaurin({
      modelId: 'maclaurin-exp',
      xValue: 1.0,
      orderN: 6,
    });

    expect(res.orderN).toBe(6);
    expect(res.actualDegreeAtN).toBe(6);
    expect(res.steps).toHaveLength(7); // k = 0..6
    // P_6(1) = 1957 / 720 ≈ 2.71805556
    expect(res.polynomialAtN).toBeCloseTo(1957 / 720, 6);
    expect(res.exactFx).toBeCloseTo(Math.E, 6);
    expect(res.absErrorAtN).toBeCloseTo(Math.E - 1957 / 720, 6);
  });

  it('verifies Golden Case 2: Maclaurin series for sin(x) and cos(x) including order vs degree distinction (Example 3)', () => {
    const sinRes = simulateTaylorMaclaurin({
      modelId: 'maclaurin-sin',
      xValue: 1.0,
      orderN: 6,
    });
    // f^(6)(0) = 0 for sin x, so P_6(x) = P_5(x) has order 6 and actual algebraic degree 5
    expect(sinRes.orderN).toBe(6);
    expect(sinRes.actualDegreeAtN).toBe(5);
    expect(sinRes.polynomialAtN).toBeCloseTo(101 / 120, 6);
    expect(sinRes.exactFx).toBeCloseTo(Math.sin(1.0), 6);

    const cosOrder5 = simulateTaylorMaclaurin({
      modelId: 'maclaurin-cos',
      xValue: 1.0,
      orderN: 5,
    });
    // For cos x, odd derivative f^(5)(0) = 0 so order 5 polynomial has actual algebraic degree 4!
    expect(cosOrder5.orderN).toBe(5);
    expect(cosOrder5.actualDegreeAtN).toBe(4);

    const cosOrder6 = simulateTaylorMaclaurin({
      modelId: 'maclaurin-cos',
      xValue: 1.0,
      orderN: 6,
    });
    expect(cosOrder6.actualDegreeAtN).toBe(6);
    expect(cosOrder6.polynomialAtN).toBeCloseTo(389 / 720, 6);
    expect(cosOrder6.exactFx).toBeCloseTo(Math.cos(1.0), 6);
  });

  it('verifies Shifted Taylor Series for f(x) = 1/x at center a = 2 (Example 1, p. 627)', () => {
    const invRes = simulateTaylorMaclaurin({
      modelId: 'shifted-taylor-invx',
      xValue: 2.5,
      orderN: 6,
    });
    expect(invRes.centerA).toBe(2);
    expect(invRes.exactFx).toBeCloseTo(0.4, 6);
    expect(invRes.absErrorAtN).toBeLessThan(1e-3);
    expect(evaluateTaylorCoefficientAtOrder('shifted-taylor-invx', 0).ck).toBeCloseTo(0.5, 6);
    expect(evaluateTaylorTargetFunction('shifted-taylor-invx', 2.0)).toBeCloseTo(0.5, 6);
  });

  it('clamps non-finite inputs and builds deterministic SVG geometry', () => {
    const res = simulateTaylorMaclaurin({
      modelId: 'maclaurin-exp',
      xValue: Number.NaN,
      orderN: 99,
    });
    expect(res.xValue).toBe(-2.0);
    expect(res.orderN).toBe(12);
    expect(evaluateTaylorPolynomialAtX('maclaurin-exp', 2, 1.0)).toBeCloseTo(2.5, 6);

    const geom = buildTaylorMaclaurinVisualGeometry(res);
    expect(geom.width).toBe(640);
    expect(geom.height).toBe(280);
    expect(geom.samples.length).toBeGreaterThan(30);
    expect(geom.exactCurvePathD).toContain('M');
    expect(geom.polyCurvePathD).toContain('M');
  });
});

