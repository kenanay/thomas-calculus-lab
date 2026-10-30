import {describe, expect, it} from 'vitest';
import {
  checkTwoSidedLimitExistence,
  evaluateOneSidedLimits,
  evaluateSubgradientRelu,
  ONE_SIDED_CATALOG,
  sampleDirectionalApproaches,
  sampleOneSidedCurve
} from './one-sided-limits';

describe('one-sided-limits math core', () => {
  it('evaluates unit step Heaviside jump discontinuity correctly', () => {
    const evalResult = evaluateOneSidedLimits('step-heaviside');

    expect(evalResult.targetC).toBe(0.0);
    expect(evalResult.leftLimit).toBe(0.0);
    expect(evalResult.rightLimit).toBe(1.0);
    expect(evalResult.twoSidedExists).toBe(false);
    expect(evalResult.twoSidedLimit).toBeNull();
    expect(evalResult.jumpSize).toBe(1.0);
    expect(evalResult.discontinuityType).toBe('jump');

    // Test approach points
    expect(evalResult.approaches.length).toBeGreaterThan(0);
    const smallest = evalResult.approaches[evalResult.approaches.length - 1]!;
    expect(smallest.yLeft).toBe(0.0);
    expect(smallest.yRight).toBe(1.0);
  });

  it('evaluates continuous piecewise function where one-sided limits match', () => {
    const evalResult = evaluateOneSidedLimits('piecewise-continuous');

    expect(evalResult.targetC).toBe(2.0);
    expect(evalResult.leftLimit).toBe(3.0);
    expect(evalResult.rightLimit).toBe(3.0);
    expect(evalResult.twoSidedExists).toBe(true);
    expect(evalResult.twoSidedLimit).toBe(3.0);
    expect(evalResult.jumpSize).toBe(0.0);
    expect(evalResult.discontinuityType).toBe('none');

    // Check approaching values
    const step = 0.01;
    const approaches = sampleDirectionalApproaches('piecewise-continuous', 2.0, [step]);
    expect(approaches[0]?.yLeft).toBeCloseTo(2.99, 5);
    expect(approaches[0]?.yRight).toBeCloseTo(2.99, 5);
  });

  it('evaluates domain boundary of semicircle where one side is outside real domain', () => {
    const evalResult = evaluateOneSidedLimits('semicircle-boundary');

    expect(evalResult.targetC).toBe(-2.0);
    expect(evalResult.leftLimit).toBeNull();
    expect(evalResult.rightLimit).toBe(0.0);
    expect(evalResult.twoSidedExists).toBe(false);
    expect(evalResult.twoSidedLimit).toBeNull();
    expect(evalResult.discontinuityType).toBe('boundary');

    // Left of -2 is outside domain, fn returns null
    const model = ONE_SIDED_CATALOG['semicircle-boundary'];
    expect(model.fn(-2.1)).toBeNull();
    expect(model.fn(-2.0)).toBeCloseTo(0.0, 5);
    expect(model.fn(0.0)).toBeCloseTo(2.0, 5);
    expect(model.fn(2.0)).toBeCloseTo(0.0, 5);
    expect(model.fn(2.1)).toBeNull();
  });

  it('evaluates greatest integer (floor) function at integer c=3', () => {
    const evalResult = evaluateOneSidedLimits('floor-greatest-integer');

    expect(evalResult.targetC).toBe(3.0);
    expect(evalResult.leftLimit).toBe(2.0);
    expect(evalResult.rightLimit).toBe(3.0);
    expect(evalResult.twoSidedExists).toBe(false);
    expect(evalResult.jumpSize).toBe(1.0);
  });

  it('evaluates sinc trigonometric limit where one-sided limits match at removable hole', () => {
    const evalResult = evaluateOneSidedLimits('sinc-geometric');

    expect(evalResult.targetC).toBe(0.0);
    expect(evalResult.leftLimit).toBe(1.0);
    expect(evalResult.rightLimit).toBe(1.0);
    expect(evalResult.twoSidedExists).toBe(true);
    expect(evalResult.twoSidedLimit).toBe(1.0);
    expect(evalResult.discontinuityType).toBe('removable');

    // At exact 0, model function returns null (hole)
    const model = ONE_SIDED_CATALOG['sinc-geometric'];
    expect(model.fn(0.0)).toBeNull();
    expect(model.fn(0.001)).toBeCloseTo(0.9999998, 5);
  });

  it('correctly determines two-sided limit existence based on Theorem 6', () => {
    // Matching limits
    const match = checkTwoSidedLimitExistence(2.5, 2.5);
    expect(match.exists).toBe(true);
    expect(match.value).toBe(2.5);
    expect(match.jump).toBe(0.0);

    // Unequal limits (jump)
    const jump = checkTwoSidedLimitExistence(1.0, 4.0);
    expect(jump.exists).toBe(false);
    expect(jump.value).toBeNull();
    expect(jump.jump).toBe(3.0);

    // Undefined one side
    const undef = checkTwoSidedLimitExistence(null, 0.0);
    expect(undef.exists).toBe(false);
    expect(undef.value).toBeNull();
    expect(undef.jump).toBeNull();
  });

  it('evaluates AI ReLU activation subgradient and one-sided derivatives at x=0', () => {
    // Left of 0: slope is 0
    const leftCase = evaluateSubgradientRelu(-1.5);
    expect(leftCase.value).toBe(0.0);
    expect(leftCase.leftDerivative).toBe(0.0);
    expect(leftCase.rightDerivative).toBe(0.0);
    expect(leftCase.isDifferentiable).toBe(true);
    expect(leftCase.subgradientRange).toEqual([0.0, 0.0]);

    // Right of 0: slope is 1
    const rightCase = evaluateSubgradientRelu(2.0);
    expect(rightCase.value).toBe(2.0);
    expect(rightCase.leftDerivative).toBe(1.0);
    expect(rightCase.rightDerivative).toBe(1.0);
    expect(rightCase.isDifferentiable).toBe(true);
    expect(rightCase.subgradientRange).toEqual([1.0, 1.0]);

    // Exactly at x = 0: non-differentiable corner, left=0, right=1, subgradient=[0, 1]
    const zeroCase = evaluateSubgradientRelu(0.0);
    expect(zeroCase.value).toBe(0.0);
    expect(zeroCase.leftDerivative).toBe(0.0);
    expect(zeroCase.rightDerivative).toBe(1.0);
    expect(zeroCase.isDifferentiable).toBe(false);
    expect(zeroCase.subgradientRange).toEqual([0.0, 1.0]);
    expect(zeroCase.pytorchChoice).toBe(0.0);
    expect(zeroCase.tensorflowChoice).toBe(0.0);
  });

  it('samples curve points safely without NaN or infinity', () => {
    const points = sampleOneSidedCurve('semicircle-boundary', -2.5, 2.5, 50);
    expect(points.length).toBe(50);
    for (const pt of points) {
      if (pt !== null) {
        expect(Number.isFinite(pt.x)).toBe(true);
        expect(Number.isFinite(pt.y)).toBe(true);
      }
    }
  });
});
