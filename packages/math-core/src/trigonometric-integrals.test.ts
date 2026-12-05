import { describe, expect, it } from 'vitest';
import {
  TRIG_INTEGRAL_MODELS,
  calculateTrigIntegralState,
  evaluateTrigAntiderivative,
  evaluateTrigDefiniteIntegral,
  evaluateTrigIntegrand,
  generateTrigCurvePoints,
  getTrigIdentitySteps,
  verifyTrigFTC
} from './trigonometric-integrals';

describe('Thomas 8.3 Trigonometric Integrals Math Core', () => {
  it('Model 1 (sin-odd-power): evaluates golden integral ∫_0^{π/2} sin³(x) cos²(x) dx = 2/15 ≈ 0.133333', () => {
    const lower = 0;
    const upper = Math.PI / 2;
    const result = evaluateTrigDefiniteIntegral('sin-odd-power', lower, upper, 3, 2);
    const expected = 2 / 15;
    expect(result).toBeCloseTo(expected, 6);
    expect(result).toBeCloseTo(0.133333, 5);

    // Integrand check at x = π/4: sin(π/4)^3 * cos(π/4)^2 = (1/√2)^5 = 1 / (4√2) ≈ 0.176777
    const fAtPiOver4 = evaluateTrigIntegrand('sin-odd-power', Math.PI / 4, 3, 2);
    expect(fAtPiOver4).toBeCloseTo(1 / (4 * Math.SQRT2), 5);
  });

  it('Model 2 (cos-odd-power): evaluates golden integral ∫_0^{π/2} cos³(x) dx = 2/3 ≈ 0.666667', () => {
    const lower = 0;
    const upper = Math.PI / 2;
    const result = evaluateTrigDefiniteIntegral('cos-odd-power', lower, upper, 0, 3);
    const expected = 2 / 3;
    expect(result).toBeCloseTo(expected, 6);
    expect(result).toBeCloseTo(0.666667, 5);

    // Antiderivative at π/2: sin(π/2) - sin^3(π/2)/3 = 1 - 1/3 = 2/3
    const FUpper = evaluateTrigAntiderivative('cos-odd-power', upper, 0, 3);
    expect(FUpper).toBeCloseTo(2 / 3, 6);
  });

  it('Model 3 (both-even-half-angle): evaluates golden integral ∫_0^{π/2} sin²(x) cos²(x) dx = π/16 ≈ 0.196350', () => {
    const lower = 0;
    const upper = Math.PI / 2;
    const result = evaluateTrigDefiniteIntegral('both-even-half-angle', lower, upper, 2, 2);
    const expected = Math.PI / 16;
    expect(result).toBeCloseTo(expected, 6);
    expect(result).toBeCloseTo(0.19635, 5);

    // Integrand check at x = π/4: sin^2(π/4)*cos^2(π/4) = (1/2)*(1/2) = 1/4 = 0.25
    const fAtPiOver4 = evaluateTrigIntegrand('both-even-half-angle', Math.PI / 4, 2, 2);
    expect(fAtPiOver4).toBeCloseTo(0.25, 6);
  });

  it('Model 4 (product-to-sum-orthogonality): evaluates golden integral ∫_0^{π/2} sin(3x) cos(2x) dx = 3/5 = 0.600000', () => {
    const lower = 0;
    const upper = Math.PI / 2;
    const result = evaluateTrigDefiniteIntegral('product-to-sum-orthogonality', lower, upper, 3, 2);
    expect(result).toBeCloseTo(0.6, 6);

    // Fourier Orthogonality on [-π, π]: integral should be exactly 0
    const fullPeriodResult = evaluateTrigDefiniteIntegral(
      'product-to-sum-orthogonality',
      -Math.PI,
      Math.PI,
      3,
      2
    );
    expect(Math.abs(fullPeriodResult)).toBeLessThan(1e-12);
  });

  it('Model 5 (secant-even-power): evaluates golden integral ∫_0^{π/4} sec⁴(x) dx = 4/3 ≈ 1.333333', () => {
    const lower = 0;
    const upper = Math.PI / 4;
    const result = evaluateTrigDefiniteIntegral('secant-even-power', lower, upper, 4, 0);
    const expected = 4 / 3;
    expect(result).toBeCloseTo(expected, 6);
    expect(result).toBeCloseTo(1.333333, 5);
  });

  it('FTC Derivative Verification: confirms max |F\'(x) - f(x)| < 1e-4 across all 5 models', () => {
    const models = [
      { id: 'sin-odd-power' as const, m: 3, n: 2, lower: 0, upper: Math.PI / 2 },
      { id: 'cos-odd-power' as const, m: 0, n: 3, lower: 0, upper: Math.PI / 2 },
      { id: 'both-even-half-angle' as const, m: 2, n: 2, lower: 0, upper: Math.PI / 2 },
      { id: 'product-to-sum-orthogonality' as const, m: 3, n: 2, lower: 0, upper: Math.PI / 2 },
      { id: 'secant-even-power' as const, m: 4, n: 0, lower: 0, upper: Math.PI / 4 }
    ];

    for (const { id, m, n, lower, upper } of models) {
      const { maxError, isVerified } = verifyTrigFTC(id, lower, upper, m, n);
      expect(isVerified).toBe(true);
      expect(maxError).toBeLessThan(1e-4);
    }
  });

  it('Step decomposition: returns step-by-step transformation rows for all models', () => {
    for (const modelId of Object.keys(TRIG_INTEGRAL_MODELS) as (keyof typeof TRIG_INTEGRAL_MODELS)[]) {
      const steps = getTrigIdentitySteps(modelId);
      expect(steps.length).toBeGreaterThanOrEqual(4);
      const firstStep = steps[0]!;
      expect(firstStep.stepNumber).toBe(1);
      expect(firstStep.latex.length).toBeGreaterThan(0);
      expect(firstStep.explanationTr.length).toBeGreaterThan(0);
      expect(firstStep.explanationEn.length).toBeGreaterThan(0);
    }
  });

  it('Curve sampling: generates valid points array with non-NaN values', () => {
    const points = generateTrigCurvePoints('sin-odd-power', 0, Math.PI / 2, 3, 2, 25);
    expect(points.length).toBe(25);
    for (const pt of points) {
      expect(Number.isFinite(pt.x)).toBe(true);
      expect(Number.isFinite(pt.f)).toBe(true);
      expect(Number.isFinite(pt.F)).toBe(true);
    }
  });

  it('State calculator: produces integrated state with verified FTC and correct bounds', () => {
    const state = calculateTrigIntegralState('product-to-sum-orthogonality', 0, Math.PI / 2, 3, 2);
    expect(state.modelId).toBe('product-to-sum-orthogonality');
    expect(state.definiteIntegral).toBeCloseTo(0.6, 6);
    expect(state.isFtcVerified).toBe(true);
    expect(state.ftcDerivativeError).toBeLessThan(1e-4);
    expect(state.curvePoints.length).toBeGreaterThan(10);
    expect(state.identitySteps.length).toBe(4);
  });
});
