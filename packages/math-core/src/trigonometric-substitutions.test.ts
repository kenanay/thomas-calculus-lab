import { describe, expect, it } from 'vitest';
import {
  TRIG_SUB_MODELS,
  calculateReferenceTriangle,
  calculateTrigSubState,
  evaluateTrigSubAntiderivative,
  evaluateTrigSubDefiniteIntegral,
  evaluateTrigSubIntegrand,
  generateTrigSubCurvePoints,
  getTrigSubSteps,
  verifyTrigSubFTC
} from './trigonometric-substitutions';

describe('Thomas 8.4 Trigonometric Substitutions Math Core', () => {
  it('Model 1 (sine-substitution): evaluates golden integral ∫_0^2 √(4 - x²) dx = π ≈ 3.141593', () => {
    const lower = 0;
    const upper = 2;
    const a = 2;
    const result = evaluateTrigSubDefiniteIntegral('sine-substitution', lower, upper, a);
    expect(result).toBeCloseTo(Math.PI, 6);
    expect(result).toBeCloseTo(3.141593, 5);

    // Integrand at x = 0: √(4 - 0) = 2
    expect(evaluateTrigSubIntegrand('sine-substitution', 0, 2)).toBeCloseTo(2, 6);
    // Antiderivative at x = 2: (4/2)*arcsin(1) + 0 = π
    expect(evaluateTrigSubAntiderivative('sine-substitution', 2, 2)).toBeCloseTo(Math.PI, 6);
  });

  it('Model 2 (tangent-substitution): evaluates golden integral ∫_0^1 1/(1 + x²)^(3/2) dx = 1/√2 ≈ 0.707107', () => {
    const lower = 0;
    const upper = 1;
    const a = 1;
    const result = evaluateTrigSubDefiniteIntegral('tangent-substitution', lower, upper, a);
    const expected = 1 / Math.SQRT2;
    expect(result).toBeCloseTo(expected, 6);
    expect(result).toBeCloseTo(0.707107, 5);

    // Integrand at x = 0: 1 / 1^(3/2) = 1
    expect(evaluateTrigSubIntegrand('tangent-substitution', 0, 1)).toBeCloseTo(1, 6);
    // Integrand at x = 1: 1 / (2)^(1.5) = 1 / (2√2) ≈ 0.353553
    expect(evaluateTrigSubIntegrand('tangent-substitution', 1, 1)).toBeCloseTo(1 / (2 * Math.SQRT2), 5);
  });

  it('Model 3 (secant-substitution): evaluates golden integral ∫_2^4 1/(x√(x² - 4)) dx = π/6 ≈ 0.523599', () => {
    const lower = 2;
    const upper = 4;
    const a = 2;
    const result = evaluateTrigSubDefiniteIntegral('secant-substitution', lower, upper, a);
    const expected = Math.PI / 6;
    expect(result).toBeCloseTo(expected, 6);
    expect(result).toBeCloseTo(0.523599, 5);

    // Antiderivative at x = 4: (1/2)*arccos(2/4) = (1/2)*(π/3) = π/6
    expect(evaluateTrigSubAntiderivative('secant-substitution', 4, 2)).toBeCloseTo(Math.PI / 6, 6);
  });

  it('Model 4 (completing-square-substitution): evaluates golden integral ∫_1^3 1/√((x-1)² + 4) dx = ln(1 + √2) ≈ 0.881374', () => {
    const lower = 1;
    const upper = 3;
    const a = 2;
    const h = 1;
    const result = evaluateTrigSubDefiniteIntegral('completing-square-substitution', lower, upper, a, h);
    const expected = Math.log(1 + Math.SQRT2);
    expect(result).toBeCloseTo(expected, 6);
    expect(result).toBeCloseTo(0.881374, 5);
  });

  it('FTC Derivative Verification: confirms max |F\'(x) - f(x)| < 1e-4 across all 4 models', () => {
    const testCases = [
      { id: 'sine-substitution' as const, lower: 0.1, upper: 1.8, a: 2, h: 0 },
      { id: 'tangent-substitution' as const, lower: 0.0, upper: 1.5, a: 1, h: 0 },
      { id: 'secant-substitution' as const, lower: 2.2, upper: 4.5, a: 2, h: 0 },
      { id: 'completing-square-substitution' as const, lower: 1.1, upper: 3.2, a: 2, h: 1 }
    ];

    for (const { id, lower, upper, a, h } of testCases) {
      const { maxError, isVerified } = verifyTrigSubFTC(id, lower, upper, a, h);
      expect(isVerified).toBe(true);
      expect(maxError).toBeLessThan(1e-4);
    }
  });

  it('Reference Right Triangle Geometry: calculates correct side lengths and theta angle', () => {
    // Sine model at x = 1, a = 2: sin(θ) = 1/2 => θ = π/6, opp = 1, adj = √3, hyp = 2
    const tri1 = calculateReferenceTriangle('sine-substitution', 1, 2);
    expect(tri1.opposite).toBeCloseTo(1, 6);
    expect(tri1.hypotenuse).toBeCloseTo(2, 6);
    expect(tri1.adjacent).toBeCloseTo(Math.sqrt(3), 6);
    expect(tri1.thetaRad).toBeCloseTo(Math.PI / 6, 6);

    // Tangent model at x = 1, a = 1: tan(θ) = 1 => θ = π/4, opp = 1, adj = 1, hyp = √2
    const tri2 = calculateReferenceTriangle('tangent-substitution', 1, 1);
    expect(tri2.opposite).toBeCloseTo(1, 6);
    expect(tri2.adjacent).toBeCloseTo(1, 6);
    expect(tri2.hypotenuse).toBeCloseTo(Math.SQRT2, 6);
    expect(tri2.thetaRad).toBeCloseTo(Math.PI / 4, 6);

    // Secant model at x = 4, a = 2: sec(θ) = 2 => cos(θ) = 1/2 => θ = π/3, hyp = 4, adj = 2, opp = √12
    const tri3 = calculateReferenceTriangle('secant-substitution', 4, 2);
    expect(tri3.hypotenuse).toBeCloseTo(4, 6);
    expect(tri3.adjacent).toBeCloseTo(2, 6);
    expect(tri3.opposite).toBeCloseTo(Math.sqrt(12), 6);
    expect(tri3.thetaRad).toBeCloseTo(Math.PI / 3, 6);
  });

  it('Step decomposition: returns step-by-step transformation rows for all models', () => {
    for (const modelId of Object.keys(TRIG_SUB_MODELS) as (keyof typeof TRIG_SUB_MODELS)[]) {
      const steps = getTrigSubSteps(modelId);
      expect(steps.length).toBeGreaterThanOrEqual(4);
      const firstStep = steps[0]!;
      expect(firstStep.stepNumber).toBe(1);
      expect(firstStep.latex.length).toBeGreaterThan(0);
      expect(firstStep.explanationTr.length).toBeGreaterThan(0);
      expect(firstStep.explanationEn.length).toBeGreaterThan(0);
    }
  });

  it('Curve sampling: generates valid points array with non-NaN values', () => {
    const points = generateTrigSubCurvePoints('sine-substitution', 0, 2, 2, 0, 25);
    expect(points.length).toBe(25);
    for (const pt of points) {
      expect(Number.isFinite(pt.x)).toBe(true);
      expect(Number.isFinite(pt.f)).toBe(true);
      expect(Number.isFinite(pt.F)).toBe(true);
    }
  });

  it('State calculator: produces integrated state with verified FTC and correct bounds', () => {
    const state = calculateTrigSubState('sine-substitution', 0, 2, 2, 0);
    expect(state.modelId).toBe('sine-substitution');
    expect(state.definiteIntegral).toBeCloseTo(Math.PI, 6);
    expect(state.isFtcVerified).toBe(true);
    expect(state.ftcDerivativeError).toBeLessThan(1e-4);
    expect(state.curvePoints.length).toBeGreaterThan(10);
    expect(state.steps.length).toBe(4);
    expect(state.referenceTriangle).toBeDefined();
  });
});
