import {describe, expect, it} from 'vitest';

import {
  evaluateDerivativeAtPoint,
  evaluateSingleParameterLoss,
  sampleDerivativeCurve
} from './derivative-at-point';

describe('derivative at a point math core', () => {
  it('converges to f\'(1)=2 for f(x)=x^2 from both sides', () => {
    const coarse = evaluateDerivativeAtPoint('quadratic', 1, 0.5);
    const fine = evaluateDerivativeAtPoint('quadratic', 1, 0.001);
    expect(coarse.left.slope).toBeCloseTo(1.5, 12);
    expect(coarse.right.slope).toBeCloseTo(2.5, 12);
    expect(fine.left.slope).toBeCloseTo(1.999, 10);
    expect(fine.right.slope).toBeCloseTo(2.001, 10);
    expect(fine.derivative).toBe(2);
    expect(fine.classification).toBe('finite');
    expect(fine.tangentLine).toEqual({m: 2, b: -1});
  });

  it('never divides directly by zero when h=0', () => {
    const result = evaluateDerivativeAtPoint('quadratic', 1, 0);
    expect(result.left.status).toBe('singular');
    expect(result.right.status).toBe('singular');
    expect(result.left.slope).toBeNull();
    expect(result.right.slope).toBeNull();
    expect(result.derivative).toBe(2);
  });

  it('classifies the absolute-value corner using unequal one-sided slopes', () => {
    const result = evaluateDerivativeAtPoint('absolute-value', 0, 0.01);
    expect(result.left.slope).toBe(-1);
    expect(result.right.slope).toBe(1);
    expect(result.analyticLeftSlope).toBe(-1);
    expect(result.analyticRightSlope).toBe(1);
    expect(result.classification).toBe('corner');
    expect(result.derivative).toBeNull();
    expect(result.tangentLine).toBeNull();
  });

  it('classifies cube root at zero as a vertical tangent, not a finite derivative', () => {
    const coarse = evaluateDerivativeAtPoint('cube-root', 0, 0.1);
    const fine = evaluateDerivativeAtPoint('cube-root', 0, 0.001);
    expect(fine.left.slope!).toBeGreaterThan(coarse.left.slope!);
    expect(fine.right.slope!).toBeGreaterThan(coarse.right.slope!);
    expect(fine.analyticLeftSlope).toBe('positive-infinity');
    expect(fine.analyticRightSlope).toBe('positive-infinity');
    expect(fine.classification).toBe('vertical-tangent');
    expect(fine.derivative).toBeNull();
    expect(fine.verticalTangentX).toBe(0);
  });

  it('keeps the square-root left side outside the real domain', () => {
    const result = evaluateDerivativeAtPoint('square-root-boundary', 0, 0.01);
    expect(result.left.status).toBe('outside-domain');
    expect(result.right.status).toBe('finite');
    expect(result.right.slope).toBeCloseTo(10, 12);
    expect(result.classification).toBe('domain-boundary');
    expect(result.derivative).toBeNull();
  });

  it('samples real-domain curves without non-finite points', () => {
    const points = sampleDerivativeCurve('square-root-boundary', 101);
    expect(points.some((point) => point === null)).toBe(true);
    for (const point of points) {
      if (point !== null) {
        expect(Number.isFinite(point.x)).toBe(true);
        expect(Number.isFinite(point.y)).toBe(true);
        expect(point.x).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it('computes a loss gradient step from the documented golden case', () => {
    const result = evaluateSingleParameterLoss(5, 0.1);
    expect(result.loss).toBe(5);
    expect(result.gradient).toBe(4);
    expect(result.nextWeight).toBeCloseTo(4.6, 12);
    expect(result.nextLoss).toBeCloseTo(3.56, 12);
    expect(result.decreasesLoss).toBe(true);
  });

  it('rejects non-finite and negative step inputs', () => {
    expect(() => evaluateDerivativeAtPoint('quadratic', Number.NaN, 0.1)).toThrow(RangeError);
    expect(() => evaluateDerivativeAtPoint('quadratic', 1, -0.1)).toThrow(RangeError);
    expect(() => evaluateSingleParameterLoss(1, -0.1)).toThrow(RangeError);
  });
});
