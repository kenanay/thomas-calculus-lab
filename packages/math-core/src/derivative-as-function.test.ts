import {describe, expect, it} from 'vitest';
import {
  DualNumberOps,
  FUNCTION_MODELS,
  evaluateFunctionAndDerivative,
  sampleDerivativeCurveSegments,
  sampleFunctionCurve
} from './derivative-as-function';

describe('derivative-as-function math engine', () => {
  it('correctly evaluates quadratic function and its derivative at key points', () => {
    // f(x) = x^2 - 2x => f'(x) = 2x - 2
    const at0 = evaluateFunctionAndDerivative('quadratic', 0);
    expect(at0.fx).toBe(0);
    expect(at0.fPrime).toBe(-2);
    expect(at0.status).toBe('differentiable');
    expect(at0.tangentLine?.m).toBe(-2);
    expect(at0.tangentLine?.b).toBe(0);

    const at1 = evaluateFunctionAndDerivative('quadratic', 1);
    expect(at1.fx).toBe(-1);
    expect(at1.fPrime).toBe(0); // vertex minimum
    expect(at1.tangentLine?.m).toBe(0);
    expect(at1.tangentLine?.b).toBe(-1);

    const at2 = evaluateFunctionAndDerivative('quadratic', 2);
    expect(at2.fx).toBe(0);
    expect(at2.fPrime).toBe(2);
  });

  it('correctly evaluates cubic oscillation and its local extrema', () => {
    // f(x) = x^3/3 - x => f'(x) = x^2 - 1
    const atMinus1 = evaluateFunctionAndDerivative('cubic', -1);
    expect(atMinus1.fx).toBeCloseTo(2 / 3);
    expect(atMinus1.fPrime).toBeCloseTo(0); // local maximum

    const at1 = evaluateFunctionAndDerivative('cubic', 1);
    expect(at1.fx).toBeCloseTo(-2 / 3);
    expect(at1.fPrime).toBeCloseTo(0); // local minimum

    const at0 = evaluateFunctionAndDerivative('cubic', 0);
    expect(at0.fx).toBe(0);
    expect(at0.fPrime).toBe(-1);
  });

  it('identifies corner and step discontinuity in derivative for absolute value', () => {
    const atCorner = evaluateFunctionAndDerivative('absolute-value', 0);
    expect(atCorner.status).toBe('corner');
    expect(atCorner.fPrime).toBeNull();
    expect(atCorner.fx).toBe(0);

    const atRight = evaluateFunctionAndDerivative('absolute-value', 1.5);
    expect(atRight.status).toBe('differentiable');
    expect(atRight.fPrime).toBe(1);

    const atLeft = evaluateFunctionAndDerivative('absolute-value', -1.5);
    expect(atLeft.status).toBe('differentiable');
    expect(atLeft.fPrime).toBe(-1);
  });

  it('identifies vertical tangent for cube root function at x = 0', () => {
    const atOrigin = evaluateFunctionAndDerivative('cube-root', 0);
    expect(atOrigin.status).toBe('vertical-tangent');
    expect(atOrigin.fPrime).toBeNull();
    expect(atOrigin.tangentLine).toBeNull(); // vertical line x = 0

    const atOne = evaluateFunctionAndDerivative('cube-root', 1);
    expect(atOne.status).toBe('differentiable');
    expect(atOne.fPrime).toBeCloseTo(1 / 3);

    const atEight = evaluateFunctionAndDerivative('cube-root', 8);
    expect(atEight.status).toBe('differentiable');
    // f'(8) = 1 / (3 * 8^(2/3)) = 1 / (3 * 4) = 1/12
    expect(atEight.fPrime).toBeCloseTo(1 / 12);
  });

  it('computes forward-mode automatic differentiation via Dual Numbers', () => {
    // Evaluate f(x) = x^2 - 2x via dual numbers at x = 3
    // X = 3 + 1ε
    // X^2 = 9 + 6ε
    // 2X = 6 + 2ε
    // X^2 - 2X = 3 + 4ε => f(3) = 3, f'(3) = 4
    const x = DualNumberOps.variable(3);
    const xSquared = DualNumberOps.square(x);
    const twoX = DualNumberOps.scale(x, 2);
    const result = DualNumberOps.sub(xSquared, twoX);

    expect(result.real).toBe(3);
    expect(result.dual).toBe(4);

    const modelDual = FUNCTION_MODELS.quadratic.evaluateDual(3);
    expect(modelDual?.real).toBe(3);
    expect(modelDual?.dual).toBe(4);
  });

  it('generates valid curve samples and segmented derivative curves', () => {
    const fnPoints = sampleFunctionCurve('quadratic', 50);
    expect(fnPoints.length).toBe(50);
    expect(fnPoints[0]?.x).toBe(-2);
    expect(fnPoints[49]?.x).toBe(4);

    // Absolute value derivative curve segments should split around x = 0
    const segments = sampleDerivativeCurveSegments('absolute-value', 100);
    expect(segments.length).toBeGreaterThanOrEqual(2);
    // Left segment should have y = -1, right segment should have y = +1
    expect(segments[0]?.[0]?.y).toBe(-1);
    const lastSeg = segments[segments.length - 1];
    expect(lastSeg?.[lastSeg.length - 1]?.y).toBe(1);
  });
});
