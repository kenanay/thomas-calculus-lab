import {describe, expect, it} from 'vitest';
import {
  evaluateContinuityAtPoint,
  evaluateIntermediateValueTheorem,
  evaluateSmoothSurrogate,
  sampleContinuityCurve
} from './continuity';

describe('continuity math core', () => {
  it('correctly evaluates removable discontinuity for undefined, detached, and patched states', () => {
    // State 1: f(1) is undefined (hole)
    const holeCheck = evaluateContinuityAtPoint('removable-hole', 1.0, null);
    expect(holeCheck.condition1Defined).toBe(false);
    expect(holeCheck.condition2LimitExists).toBe(true);
    expect(holeCheck.limitValue).toBe(2.0);
    expect(holeCheck.condition3LimitEqualsFc).toBe(false);
    expect(holeCheck.isContinuous).toBe(false);
    expect(holeCheck.discontinuityType).toBe('removable');

    // State 2: f(1) is detached (f(1) = 4 != 2)
    const detachedCheck = evaluateContinuityAtPoint('removable-hole', 1.0, 4.0);
    expect(detachedCheck.condition1Defined).toBe(true);
    expect(detachedCheck.fcValue).toBe(4.0);
    expect(detachedCheck.condition2LimitExists).toBe(true);
    expect(detachedCheck.condition3LimitEqualsFc).toBe(false);
    expect(detachedCheck.isContinuous).toBe(false);
    expect(detachedCheck.discontinuityType).toBe('removable');

    // State 3: f(1) is patched continuously (f(1) = 2 == limit)
    const continuousCheck = evaluateContinuityAtPoint('removable-hole', 1.0, 2.0);
    expect(continuousCheck.condition1Defined).toBe(true);
    expect(continuousCheck.fcValue).toBe(2.0);
    expect(continuousCheck.condition2LimitExists).toBe(true);
    expect(continuousCheck.condition3LimitEqualsFc).toBe(true);
    expect(continuousCheck.isContinuous).toBe(true);
    expect(continuousCheck.discontinuityType).toBe('none');
  });

  it('correctly detects jump discontinuity where condition 2 (limit existence) fails', () => {
    const jumpCheck = evaluateContinuityAtPoint('jump-piecewise', 1.0);
    expect(jumpCheck.condition1Defined).toBe(true);
    expect(jumpCheck.fcValue).toBe(2.0);
    expect(jumpCheck.leftLimit).toBe(1.0);
    expect(jumpCheck.rightLimit).toBe(2.0);
    expect(jumpCheck.condition2LimitExists).toBe(false);
    expect(jumpCheck.condition3LimitEqualsFc).toBe(false);
    expect(jumpCheck.isContinuous).toBe(false);
    expect(jumpCheck.discontinuityType).toBe('jump');
  });

  it('correctly detects infinite discontinuity at vertical asymptote', () => {
    const infCheck = evaluateContinuityAtPoint('infinite-asymptote', 2.0);
    expect(infCheck.condition1Defined).toBe(false);
    expect(infCheck.condition2LimitExists).toBe(false);
    expect(infCheck.isContinuous).toBe(false);
    expect(infCheck.discontinuityType).toBe('infinite');
  });

  it('validates Intermediate Value Theorem (IVT) and finds root via bisection', () => {
    // f(x) = x^3 - x - 1 on [1, 2], target root y0 = 0
    const ivt = evaluateIntermediateValueTheorem('ivt-polynomial', 1.0, 2.0, 0.0);
    expect(ivt.isApplicable).toBe(true);
    expect(ivt.fa).toBe(-1.0);
    expect(ivt.fb).toBe(5.0);
    expect(ivt.cFound).not.toBeNull();
    // Plastic number root of x^3 - x - 1 = 0 is ~ 1.324718
    expect(ivt.cFound!).toBeCloseTo(1.3247, 3);
    expect(ivt.fcFound!).toBeCloseTo(0.0, 4);
    expect(ivt.steps.length).toBeGreaterThan(5);

    // Case where target is outside [f(a), f(b)]
    const invalidIvt = evaluateIntermediateValueTheorem('ivt-polynomial', 1.0, 2.0, 10.0);
    expect(invalidIvt.isApplicable).toBe(false);
    expect(invalidIvt.cFound).toBeNull();
  });

  it('evaluates AI smooth surrogate sigmoid approximation of step function', () => {
    const evalAtZero = evaluateSmoothSurrogate(0.0, 4.0);
    expect(evalAtZero.sigmoidValue).toBeCloseTo(0.5, 5);
    // sigma'(0) = 4 * 0.5 * 0.5 = 1.0
    expect(evalAtZero.sigmoidDerivative).toBeCloseTo(1.0, 5);

    // Large positive x: both step and sigmoid are ~ 1.0
    const evalPos = evaluateSmoothSurrogate(5.0, 4.0);
    expect(evalPos.stepValue).toBe(1.0);
    expect(evalPos.sigmoidValue).toBeCloseTo(1.0, 5);
    expect(evalPos.difference).toBeLessThan(1e-4);

    // Large negative x: both step and sigmoid are ~ 0.0
    const evalNeg = evaluateSmoothSurrogate(-5.0, 4.0);
    expect(evalNeg.stepValue).toBe(0.0);
    expect(evalNeg.sigmoidValue).toBeCloseTo(0.0, 5);
    expect(evalNeg.difference).toBeLessThan(1e-4);
  });

  it('samples continuity curves safely without NaN or infinity', () => {
    const points = sampleContinuityCurve('removable-hole', -1.0, 3.5, 2.0, 60);
    expect(points.length).toBe(60);
    for (const pt of points) {
      if (pt !== null) {
        expect(Number.isFinite(pt.x)).toBe(true);
        expect(Number.isFinite(pt.y)).toBe(true);
      }
    }
  });
});
