import { describe, expect, it } from 'vitest';
import {
  ANTIDERIVATIVE_MODELS,
  compareGradientAccumulation,
  evaluateAntiderivatives,
  evaluateBaseAntiderivative,
  evaluateDerivative,
  generateSlopeField,
  solveInitialValueProblem,
} from './antiderivatives';

describe('Antiderivatives Math Engine (Thomas 13e §4.8)', () => {
  it('defines 4 canonical models with complete metadata', () => {
    expect(ANTIDERIVATIVE_MODELS).toHaveLength(4);
    const ids = ANTIDERIVATIVE_MODELS.map((m) => m.id);
    expect(ids).toContain('polynomial-family');
    expect(ids).toContain('trig-oscillator');
    expect(ids).toContain('exponential-growth');
    expect(ids).toContain('kinematics-gravity');
  });

  describe('evaluateBaseAntiderivative and evaluateDerivative', () => {
    it('evaluates polynomial f(x) = 3x^2 - 4x + 1 and F(x) = x^3 - 2x^2 + x', () => {
      // f(x)
      expect(evaluateDerivative('polynomial-family', 1.0)).toBeCloseTo(0.0);
      expect(evaluateDerivative('polynomial-family', 2.0)).toBeCloseTo(5.0);

      // F(x)
      expect(evaluateBaseAntiderivative('polynomial-family', 1.0)).toBeCloseTo(0.0);
      expect(evaluateBaseAntiderivative('polynomial-family', 2.0)).toBeCloseTo(2.0);
    });

    it('evaluates trigonometric oscillator f(x) = cos(2x) and F(x) = 0.5 sin(2x)', () => {
      expect(evaluateDerivative('trig-oscillator', 0.0)).toBeCloseTo(1.0);
      expect(evaluateDerivative('trig-oscillator', Math.PI / 4)).toBeCloseTo(0.0);

      expect(evaluateBaseAntiderivative('trig-oscillator', 0.0)).toBeCloseTo(0.0);
      expect(evaluateBaseAntiderivative('trig-oscillator', Math.PI / 4)).toBeCloseTo(0.5);
    });

    it('evaluates exponential growth f(x) = e^(0.5x) and F(x) = 2 e^(0.5x)', () => {
      expect(evaluateDerivative('exponential-growth', 0.0)).toBeCloseTo(1.0);
      expect(evaluateBaseAntiderivative('exponential-growth', 0.0)).toBeCloseTo(2.0);
      expect(evaluateBaseAntiderivative('exponential-growth', 2.0)).toBeCloseTo(2 * Math.E);
    });

    it('evaluates kinematics acceleration and velocity', () => {
      // v(0) = 20
      expect(evaluateDerivative('kinematics-gravity', 0.0)).toBeCloseTo(20.0);
      // s(0) = 0
      expect(evaluateBaseAntiderivative('kinematics-gravity', 0.0)).toBeCloseTo(0.0);
      // s(1) = -4.9(1) + 20(1) = 15.1
      expect(evaluateBaseAntiderivative('kinematics-gravity', 1.0)).toBeCloseTo(15.1);
    });
  });

  describe('solveInitialValueProblem (IVP)', () => {
    it('solves polynomial IVP y(1) = 3 => C = 3 and verifies y(2) = 5.0', () => {
      const ivp = solveInitialValueProblem('polynomial-family', 1.0, 3.0);
      expect(ivp.calculatedC).toBeCloseTo(3.0);
      expect(ivp.formulaLatex).toContain('x^3 - 2x^2 + x + 3.00');

      const yAt2 = evaluateBaseAntiderivative('polynomial-family', 2.0) + ivp.calculatedC;
      expect(yAt2).toBeCloseTo(5.0);
    });

    it('solves trigonometric IVP y(0) = 1.5 => C = 1.5', () => {
      const ivp = solveInitialValueProblem('trig-oscillator', 0.0, 1.5);
      expect(ivp.calculatedC).toBeCloseTo(1.5);
      expect(ivp.formulaLatex).toContain('\\frac{1}{2}\\sin(2x) + 1.50');
    });

    it('solves kinematics IVP s(0) = 5.0 => C = 5.0', () => {
      const ivp = solveInitialValueProblem('kinematics-gravity', 0.0, 5.0);
      expect(ivp.calculatedC).toBeCloseTo(5.0);
    });
  });

  describe('generateSlopeField', () => {
    it('generates non-empty grid of slope segments', () => {
      const field = generateSlopeField('polynomial-family', -1, 2, -2, 6, 8, 6);
      expect(field.length).toBe(48); // 8 cols * 6 rows
      const seg = field[0]!;
      expect(seg.dx).toBeGreaterThan(0);
      expect(Number.isFinite(seg.dy)).toBe(true);
    });
  });

  describe('evaluateAntiderivatives full laboratory evaluation', () => {
    it('returns complete evaluation for polynomial family', () => {
      const res = evaluateAntiderivatives('polynomial-family', 1.0, 3.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.familyCurves.length).toBe(5);
      expect(res.value.derivativeCurve.length).toBeGreaterThan(50);
      expect(res.value.ivpSolution.calculatedC).toBeCloseTo(3.0);

      // Verify that IVP curve passes through exactly (x0, y0)
      const closestPoint = res.value.ivpSolution.points.reduce((prev, curr) =>
        Math.abs(curr.x - 1.0) < Math.abs(prev.x - 1.0) ? curr : prev
      );
      expect(closestPoint.y).toBeCloseTo(3.0, 1);
    });

    it('evaluates kinematics profile for free fall gravity model', () => {
      const res = evaluateAntiderivatives('kinematics-gravity', 0.0, 5.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.kinematics).toBeDefined();
      const kin = res.value.kinematics!;
      expect(kin.tPeak).toBeCloseTo(20.0 / 9.8, 2);
      expect(kin.sPeak).toBeGreaterThan(25.0);
      expect(kin.tHitGround).toBeGreaterThan(kin.tPeak);
    });

    it('handles invalid inputs and models safely', () => {
      // @ts-expect-error Testing invalid model
      const invalidModel = evaluateAntiderivatives('unknown-model', 0, 0);
      expect(invalidModel.ok).toBe(false);

      const invalidX0 = evaluateAntiderivatives('polynomial-family', NaN, 0);
      expect(invalidX0.ok).toBe(false);
    });
  });

  describe('compareGradientAccumulation (AI bridge)', () => {
    it('accurately compares discrete Euler accumulation vs true continuous antiderivative', () => {
      const res = compareGradientAccumulation(2.0, 20, 3.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.steps.length).toBe(21);
      expect(res.value.finalTrueState).toBeCloseTo(5.0); // W(2) = 2^3 - 2(4) + 2 + 3 = 5.0
      expect(res.value.maxError).toBeLessThan(1.0);
    });
  });
});
