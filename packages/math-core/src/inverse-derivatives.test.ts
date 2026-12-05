import { describe, expect, it } from 'vitest';
import {
  evaluateInverseDerivative,
  evaluateLogLossGradient,
  getLogarithmicDiffSteps,
  generateFPoints,
  generateFInversePoints,
  INVERSE_DERIVATIVE_MODELS,
} from './inverse-derivatives';

describe('Inverse Derivatives Math Engine (Thomas 3.8)', () => {
  describe('Model Catalog & Metadata', () => {
    it('defines 5 inverse/logarithmic models with required metadata', () => {
      const keys = Object.keys(INVERSE_DERIVATIVE_MODELS);
      expect(keys).toEqual([
        'cubic-cbrt',
        'exp-ln',
        'square-sqrt',
        'log-diff-power',
        'general-log-base',
      ]);

      for (const key of keys) {
        const meta = INVERSE_DERIVATIVE_MODELS[key as keyof typeof INVERSE_DERIVATIVE_MODELS];
        expect(meta.id).toBe(key);
        expect(meta.nameTr).toBeTruthy();
        expect(meta.nameEn).toBeTruthy();
        expect(meta.fLatex).toBeTruthy();
        expect(meta.fPrimeLatex).toBeTruthy();
      }
    });
  });

  describe('Cubic and Cube Root (Thomas Ex. 1)', () => {
    it('evaluates f(2)=8, f\'(2)=12, (f^-1)\'(8)=1/12 with exact reciprocal product 1.0', () => {
      const res = evaluateInverseDerivative('cubic-cbrt', 2.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.fa).toBe(8);
      expect(res.value.dfda).toBe(12);
      expect(res.value.b).toBe(8);
      expect(res.value.finvB).toBeCloseTo(2.0, 6);
      expect(res.value.dfinvDb).toBeCloseTo(1 / 12, 6);
      expect(res.value.slopesProduct).toBeCloseTo(1.0, 6);
      expect(res.value.isReciprocalValid).toBe(true);
    });

    it('works symmetrically for negative inputs a = -2', () => {
      const res = evaluateInverseDerivative('cubic-cbrt', -2.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.fa).toBe(-8);
      expect(res.value.dfda).toBe(12);
      expect(res.value.b).toBe(-8);
      expect(res.value.finvB).toBeCloseTo(-2.0, 6);
      expect(res.value.dfinvDb).toBeCloseTo(1 / 12, 6);
      expect(res.value.slopesProduct).toBeCloseTo(1.0, 6);
    });
  });

  describe('Natural Exponential and Natural Logarithm', () => {
    it('evaluates e^1 = e, slope e, and ln(e) = 1, slope 1/e', () => {
      const res = evaluateInverseDerivative('exp-ln', 1.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.fa).toBeCloseTo(Math.E, 6);
      expect(res.value.dfda).toBeCloseTo(Math.E, 6);
      expect(res.value.finvB).toBeCloseTo(1.0, 6);
      expect(res.value.dfinvDb).toBeCloseTo(1 / Math.E, 6);
      expect(res.value.slopesProduct).toBeCloseTo(1.0, 6);
    });

    it('evaluates a = 0: e^0 = 1, slope 1, and (f^-1)\'(1) = 1', () => {
      const res = evaluateInverseDerivative('exp-ln', 0.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.fa).toBe(1);
      expect(res.value.dfda).toBe(1);
      expect(res.value.dfinvDb).toBe(1);
      expect(res.value.slopesProduct).toBe(1.0);
    });
  });

  describe('Square and Square Root (Restricted Domain x > 0)', () => {
    it('evaluates a = 2: f(2)=4, f\'(2)=4, (f^-1)\'(4)=0.25', () => {
      const res = evaluateInverseDerivative('square-sqrt', 2.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.fa).toBe(4);
      expect(res.value.dfda).toBe(4);
      expect(res.value.b).toBe(4);
      expect(res.value.finvB).toBe(2);
      expect(res.value.dfinvDb).toBe(0.25);
      expect(res.value.slopesProduct).toBe(1.0);
    });

    it('rejects non-positive domain a <= 0', () => {
      const res = evaluateInverseDerivative('square-sqrt', -1.0);
      expect(res.ok).toBe(false);
      if (res.ok) return;
      expect(res.issues[0]?.code).toBe('DOMAIN');
    });
  });

  describe('Logarithmic Differentiation: x^x', () => {
    it('evaluates f(1.5) = 1.5^1.5 and f\'(1.5) = 1.5^1.5 * (ln(1.5) + 1)', () => {
      const expectedF = Math.pow(1.5, 1.5);
      const expectedFPrime = expectedF * (Math.log(1.5) + 1);

      const res = evaluateInverseDerivative('log-diff-power', 1.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.fa).toBeCloseTo(expectedF, 6);
      expect(res.value.dfda).toBeCloseTo(expectedFPrime, 6);
      expect(res.value.isReciprocalValid).toBe(false);
    });

    it('provides 4 pedagogical steps for logarithmic differentiation', () => {
      const steps = getLogarithmicDiffSteps(1.5);
      expect(steps.length).toBe(4);
      expect(steps[0]?.stepNumber).toBe(1);
      expect(steps[1]?.stepNumber).toBe(2);
      expect(steps[2]?.stepNumber).toBe(3);
      expect(steps[3]?.stepNumber).toBe(4);
      expect(steps[3]?.latex).toContain('x^x (\\ln x + 1)');
    });
  });

  describe('General Base Logarithm: 2^x and log2(x)', () => {
    it('evaluates a = 1: 2^1 = 2, f\'(1)=2*ln(2), (f^-1)\'(2) = 1/(2*ln(2))', () => {
      const res = evaluateInverseDerivative('general-log-base', 1.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.fa).toBe(2);
      expect(res.value.dfda).toBeCloseTo(2 * Math.LN2, 6);
      expect(res.value.dfinvDb).toBeCloseTo(1 / (2 * Math.LN2), 6);
      expect(res.value.slopesProduct).toBeCloseTo(1.0, 6);
    });
  });

  describe('AI Bridge: Log Loss Gradient', () => {
    it('calculates linear error gradient p - y = -0.5 when logit = 0 and y = 1', () => {
      const bridge = evaluateLogLossGradient(1, 0);
      expect(bridge.probability).toBe(0.5);
      expect(bridge.loss).toBeCloseTo(Math.log(2), 5);
      expect(bridge.gradient).toBe(-0.5);
      expect(bridge.activationDerivative).toBe(0.25);
    });

    it('calculates positive gradient when prediction overshoots true label y = 0', () => {
      const bridge = evaluateLogLossGradient(0, 2.0);
      expect(bridge.gradient).toBeGreaterThan(0);
      expect(bridge.gradient).toBeCloseTo(bridge.probability, 6);
    });
  });

  describe('Curve Samples', () => {
    it('generates non-empty finite points for f and f^-1', () => {
      const fPoints = generateFPoints('cubic-cbrt', -2, 2, 20);
      expect(fPoints.length).toBe(21);
      expect(Number.isFinite(fPoints[0]!.y)).toBe(true);

      const finvPoints = generateFInversePoints('cubic-cbrt', -8, 8, 20);
      expect(finvPoints.length).toBe(21);
      expect(Number.isFinite(finvPoints[0]!.y)).toBe(true);
    });
  });
});
