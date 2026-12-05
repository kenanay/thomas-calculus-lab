import { describe, it, expect } from 'vitest';
import {
  evaluateTablesCasIntegrand,
  evaluateNaiveCasAntiderivative,
  evaluateTablesCasDefinite,
  numericalQuadrature,
  verifyTablesCasFTC,
  generateTablesCasCurvePoints,
  calculateTablesCasState,
  type IntegralTablesCasModelId
} from './integral-tables-cas';

describe('Thomas 8.6 Integral Tables and CAS Math Core', () => {
  it('Model 1 (Reduction Formula): computes golden case (e² - 1)/4 ≈ 1.597264 on [0, 1]', () => {
    const val = evaluateTablesCasDefinite('reduction-exponential', 0, 1);
    const expected = (Math.exp(2) - 1) / 4;
    expect(val).toBeCloseTo(expected, 6);
    expect(val).toBeCloseTo(1.597264, 5);
  });

  it('Model 2 (Table Substitution Radical): computes golden case 0.5*ln(2 + √5) ≈ 0.721818 on [0, 2]', () => {
    const val = evaluateTablesCasDefinite('table-substitution-radical', 0, 2);
    const expected = 0.5 * Math.log(2 + Math.sqrt(5));
    expect(val).toBeCloseTo(expected, 6);
    expect(val).toBeCloseTo(0.721818, 5);
  });

  it('Model 3 (CAS Equivalence artanh): computes golden case ln(2) ≈ 0.693147 on [0, 0.6]', () => {
    const val = evaluateTablesCasDefinite('cas-equivalence-artanh', 0, 0.6);
    const expected = Math.log(2);
    expect(val).toBeCloseTo(expected, 6);
    expect(val).toBeCloseTo(0.693147, 5);
  });

  it('Model 4 (CAS Spurious Discontinuity): computes continuous integral π/√3 ≈ 1.813799 on [0, π] and 2π/√3 ≈ 3.627599 on [0, 2π]', () => {
    const valHalf = evaluateTablesCasDefinite('cas-spurious-discontinuity', 0, Math.PI);
    const expectedHalf = Math.PI / Math.sqrt(3);
    expect(valHalf).toBeCloseTo(expectedHalf, 6);
    expect(valHalf).toBeCloseTo(1.813799, 5);

    const valFull = evaluateTablesCasDefinite('cas-spurious-discontinuity', 0, 2 * Math.PI);
    const expectedFull = (2 * Math.PI) / Math.sqrt(3);
    expect(valFull).toBeCloseTo(expectedFull, 5);
    expect(valFull).toBeCloseTo(3.627599, 5);

    // Demonstrate naive CAS jump flaw: naive evaluation at 2π minus naive evaluation at 0 yields 0
    const naiveFull =
      evaluateNaiveCasAntiderivative('cas-spurious-discontinuity', 2 * Math.PI) -
      evaluateNaiveCasAntiderivative('cas-spurious-discontinuity', 0);
    expect(Math.abs(naiveFull)).toBeLessThan(1e-12);
  });

  it('Numerical Quadrature (Simpson) matches symbolic evaluation within 1e-4 for all models', () => {
    const cases: Array<{ id: IntegralTablesCasModelId; a: number; b: number }> = [
      { id: 'reduction-exponential', a: 0, b: 1 },
      { id: 'table-substitution-radical', a: 0, b: 2 },
      { id: 'cas-equivalence-artanh', a: 0, b: 0.6 },
      { id: 'cas-spurious-discontinuity', a: 0, b: Math.PI }
    ];

    cases.forEach(({ id, a, b }) => {
      const symbolic = evaluateTablesCasDefinite(id, a, b);
      const numeric = numericalQuadrature((x) => evaluateTablesCasIntegrand(id, x), a, b, 200);
      expect(Math.abs(symbolic - numeric)).toBeLessThan(1e-4);
    });
  });

  it('FTC Derivative Verification: verifies |F\'(x) - f(x)| < 1e-4 across all models', () => {
    const testPoints: Array<{ id: IntegralTablesCasModelId; x: number }> = [
      { id: 'reduction-exponential', x: 0.5 },
      { id: 'table-substitution-radical', x: 1.2 },
      { id: 'cas-equivalence-artanh', x: 0.3 },
      { id: 'cas-spurious-discontinuity', x: 2.0 }
    ];

    testPoints.forEach(({ id, x }) => {
      const res = verifyTablesCasFTC(id, x);
      expect(res.passed).toBe(true);
      expect(res.err).toBeLessThan(1e-4);
    });
  });

  it('generateTablesCasCurvePoints generates valid curve points with finite coordinates', () => {
    const pts = generateTablesCasCurvePoints('reduction-exponential', 0, 1.5, 30);
    expect(pts.length).toBe(30);
    pts.forEach((pt) => {
      expect(Number.isFinite(pt.x)).toBe(true);
      expect(Number.isFinite(pt.y)).toBe(true);
    });
  });

  it('calculateTablesCasState returns complete valid state with small validation residual', () => {
    const state = calculateTablesCasState('reduction-exponential', 0, 1);
    expect(state.symbolicIntegral).toBeCloseTo(1.597264, 5);
    expect(state.numericalIntegral).toBeCloseTo(1.597264, 4);
    expect(state.validationDifference).toBeLessThan(1e-4);
    expect(state.ftcCheck.passed).toBe(true);
    expect(state.curvePoints.length).toBeGreaterThan(0);
  });
});
