import { describe, it, expect } from 'vitest';
import {
  evaluatePartialFraction,
  evaluatePartialFractionComponents,
  evaluatePartialFractionDefinite,
  verifyPartialFractionFTC,
  generatePartialFractionCurvePoints,
  calculatePartialFractionState,
  type PartialFractionModelId
} from './partial-fractions';

describe('Thomas 8.5 Partial Fractions Math Core', () => {
  it('Model 1 (Distinct Linear): computes golden case ln(3.2) ≈ 1.163151 on [2, 3]', () => {
    const val = evaluatePartialFractionDefinite('distinct-linear', 2, 3);
    const expected = Math.log(3.2);
    expect(val).toBeCloseTo(expected, 6);
    expect(val).toBeCloseTo(1.163151, 5);
  });

  it('Model 2 (Repeated Linear): computes golden case ln(2) + 0.5 ≈ 1.193147 on [0, 1]', () => {
    const val = evaluatePartialFractionDefinite('repeated-linear', 0, 1);
    const expected = Math.log(2) + 0.5;
    expect(val).toBeCloseTo(expected, 6);
    expect(val).toBeCloseTo(1.193147, 5);
  });

  it('Model 3 (Irreducible Quadratic): computes golden case (17/4)ln(2) - (5π/8) ≈ 0.982381 on [0, 1]', () => {
    const val = evaluatePartialFractionDefinite('irreducible-quadratic', 0, 1);
    const expected = (17 / 4) * Math.log(2) - (5 * Math.PI) / 8;
    expect(val).toBeCloseTo(expected, 6);
    expect(val).toBeCloseTo(0.982381, 5);
  });

  it('Model 4 (Improper Division): computes golden case 1.5 - 0.5ln(2) ≈ 1.153426 on [0, 1]', () => {
    const val = evaluatePartialFractionDefinite('improper-division', 0, 1);
    const expected = 1.5 - 0.5 * Math.log(2);
    expect(val).toBeCloseTo(expected, 6);
    expect(val).toBeCloseTo(1.153426, 5);
  });

  it('verifies component decomposition sum equals f(x) for all models', () => {
    const testPoints: Record<PartialFractionModelId, number> = {
      'distinct-linear': 2.5,
      'repeated-linear': 0.5,
      'irreducible-quadratic': 0.5,
      'improper-division': 0.8
    };

    const models: PartialFractionModelId[] = [
      'distinct-linear',
      'repeated-linear',
      'irreducible-quadratic',
      'improper-division'
    ];

    for (const modelId of models) {
      const x = testPoints[modelId];
      const fVal = evaluatePartialFraction(modelId, x);
      const comps = evaluatePartialFractionComponents(modelId, x);
      const sumComps = comps.reduce((acc, c) => acc + c, 0);
      expect(sumComps).toBeCloseTo(fVal, 8);
    }
  });

  it('verifies FTC derivative check |F\'(x) - f(x)| < 1e-4 for all 4 models', () => {
    const testPoints: Record<PartialFractionModelId, number> = {
      'distinct-linear': 2.5,
      'repeated-linear': 0.5,
      'irreducible-quadratic': 0.5,
      'improper-division': 1.0
    };

    const models: PartialFractionModelId[] = [
      'distinct-linear',
      'repeated-linear',
      'irreducible-quadratic',
      'improper-division'
    ];

    for (const modelId of models) {
      const x = testPoints[modelId];
      const check = verifyPartialFractionFTC(modelId, x);
      expect(check.passed).toBe(true);
      expect(check.err).toBeLessThan(1e-4);
    }
  });

  it('generates smooth curve sampling points without singularities or NaN', () => {
    const models: PartialFractionModelId[] = [
      'distinct-linear',
      'repeated-linear',
      'irreducible-quadratic',
      'improper-division'
    ];

    for (const modelId of models) {
      const points = generatePartialFractionCurvePoints(modelId, 60);
      expect(points.length).toBeGreaterThan(30);
      for (const pt of points) {
        expect(Number.isFinite(pt.x)).toBe(true);
        expect(Number.isFinite(pt.y)).toBe(true);
        expect(pt.components.every((c) => Number.isFinite(c))).toBe(true);
      }
    }
  });

  it('builds full partial fraction state with correct metadata and intervals', () => {
    const state = calculatePartialFractionState('distinct-linear', 2, 3);
    expect(state.modelId).toBe('distinct-linear');
    expect(state.lowerLimit).toBe(2);
    expect(state.upperLimit).toBe(3);
    expect(state.definiteIntegral).toBeCloseTo(1.163151, 5);
    expect(state.ftcCheck.passed).toBe(true);
    expect(state.curvePoints.length).toBeGreaterThan(40);
  });
});
