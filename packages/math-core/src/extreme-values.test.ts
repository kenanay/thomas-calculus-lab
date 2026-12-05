import { describe, expect, it } from 'vitest';
import {
  EXTREME_VALUE_MODELS,
  evaluateBoxConstrainedOptimization,
  evaluateExtremeValues,
  evaluateModelFunctionAndDerivative,
  getExtremeValueModelMeta,
  getModelCriticalPoints
} from './extreme-values';

describe('Extreme Values Math Engine (Thomas 4.1)', () => {
  it('exposes exactly 5 models with valid metadata', () => {
    expect(EXTREME_VALUE_MODELS).toHaveLength(5);
    const meta = getExtremeValueModelMeta('cubic-polynomial');
    expect(meta.id).toBe('cubic-polynomial');
    expect(meta.formulaLatex).toContain('x^3');

    expect(() =>
      getExtremeValueModelMeta('non-existent' as unknown as Parameters<typeof getExtremeValueModelMeta>[0])
    ).toThrow();
  });

  describe('Model evaluation & derivative', () => {
    it('evaluates cubic polynomial f(x) = x^3 - 3x^2 + 1 and f\'(x) = 3x^2 - 6x', () => {
      const at0 = evaluateModelFunctionAndDerivative('cubic-polynomial', 0);
      expect(at0.y).toBe(1);
      expect(at0.derivative).toBe(0);

      const at2 = evaluateModelFunctionAndDerivative('cubic-polynomial', 2);
      expect(at2.y).toBe(-3);
      expect(at2.derivative).toBe(0);

      const at4 = evaluateModelFunctionAndDerivative('cubic-polynomial', 4);
      expect(at4.y).toBe(17);
      expect(at4.derivative).toBe(24);
    });

    it('evaluates two-thirds power f(x) = x^(2/3) with cusp at x = 0', () => {
      const at0 = evaluateModelFunctionAndDerivative('two-thirds-power', 0);
      expect(at0.y).toBe(0);
      expect(at0.derivative).toBeNull(); // Cusp

      const at8 = evaluateModelFunctionAndDerivative('two-thirds-power', 8);
      expect(at8.y).toBeCloseTo(4, 5);
      expect(at8.derivative).toBeCloseTo((2 / 3) / 2, 5);
    });

    it('evaluates rational function f(x) = x / (x^2 + 1)', () => {
      const at1 = evaluateModelFunctionAndDerivative('rational-witch', 1);
      expect(at1.y).toBeCloseTo(0.5, 5);
      expect(at1.derivative).toBeCloseTo(0, 5);

      const atNeg1 = evaluateModelFunctionAndDerivative('rational-witch', -1);
      expect(atNeg1.y).toBeCloseTo(-0.5, 5);
      expect(atNeg1.derivative).toBeCloseTo(0, 5);
    });

    it('evaluates sine wave f(x) = sin(x)', () => {
      const atPiOver2 = evaluateModelFunctionAndDerivative('sine-wave', Math.PI / 2);
      expect(atPiOver2.y).toBeCloseTo(1, 5);
      expect(atPiOver2.derivative).toBeCloseTo(0, 5);
    });

    it('evaluates absolute value f(x) = |x - 1| - 2 with corner at x = 1', () => {
      const at1 = evaluateModelFunctionAndDerivative('absolute-value', 1);
      expect(at1.y).toBe(-2);
      expect(at1.derivative).toBeNull(); // Corner

      const at3 = evaluateModelFunctionAndDerivative('absolute-value', 3);
      expect(at3.y).toBe(0);
      expect(at3.derivative).toBe(1);
    });
  });

  describe('Critical point detection', () => {
    it('detects x = 0 and x = 2 inside (-0.5, 4.0) for cubic polynomial', () => {
      const cps = getModelCriticalPoints('cubic-polynomial', -0.5, 4.0);
      expect(cps).toHaveLength(2);
      expect(cps[0]!.x).toBe(0);
      expect(cps[0]!.isZeroDerivative).toBe(true);
      expect(cps[1]!.x).toBe(2);
      expect(cps[1]!.isZeroDerivative).toBe(true);
    });

    it('detects x = 0 with undefined derivative inside (-1, 8) for two-thirds power', () => {
      const cps = getModelCriticalPoints('two-thirds-power', -1, 8);
      expect(cps).toHaveLength(1);
      expect(cps[0]!.x).toBe(0);
      expect(cps[0]!.isZeroDerivative).toBe(false);
    });

    it('excludes critical points outside the interval', () => {
      const cps = getModelCriticalPoints('cubic-polynomial', 0.5, 1.5);
      expect(cps).toHaveLength(0); // 0 < 0.5 and 2 > 1.5
    });
  });

  describe('Thomas 3-step procedure & EVT', () => {
    it('validates golden case 1: cubic polynomial on [-0.5, 4.0]', () => {
      const res = evaluateExtremeValues('cubic-polynomial', -0.5, 4.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.evtApplies).toBe(true);
      expect(res.value.candidates).toHaveLength(4); // endpoints -0.5, 4.0; criticals 0, 2

      // Abs min is -3 at x = 2
      expect(res.value.absoluteMin.x).toBe(2);
      expect(res.value.absoluteMin.y).toBe(-3);
      expect(res.value.absoluteMin.classification).toBe('absolute-min');

      // Abs max is 17 at x = 4
      expect(res.value.absoluteMax.x).toBe(4);
      expect(res.value.absoluteMax.y).toBe(17);
      expect(res.value.absoluteMax.classification).toBe('absolute-max');
    });

    it('validates golden case 2: two-thirds power on [-1, 8]', () => {
      const res = evaluateExtremeValues('two-thirds-power', -1, 8);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      // Abs min is 0 at x = 0 (cusp)
      expect(res.value.absoluteMin.x).toBe(0);
      expect(res.value.absoluteMin.y).toBe(0);
      expect(res.value.absoluteMin.type).toBe('critical-undefined');

      // Abs max is 4 at x = 8
      expect(res.value.absoluteMax.x).toBe(8);
      expect(res.value.absoluteMax.y).toBeCloseTo(4, 5);
      expect(res.value.absoluteMax.type).toBe('right-endpoint');
    });

    it('handles invalid interval gracefully', () => {
      const res = evaluateExtremeValues('cubic-polynomial', 4.0, 2.0);
      expect(res.ok).toBe(false);
      if (res.ok) return;
      expect(res.issues[0]?.code).toBe('DOMAIN');
    });
  });

  describe('Box-Constrained Optimization (AI Bridge)', () => {
    it('identifies boundary optimum when unconstrained minimum is above boxMax', () => {
      const res = evaluateBoxConstrainedOptimization(0, 2);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isAtBoundary).toBe(true);
      expect(res.value.activeConstraint).toBe('upper-bound');
      expect(res.value.constrainedMin.x).toBe(2);
      expect(res.value.constrainedMin.y).toBeCloseTo(1.25, 4);
    });

    it('identifies boundary optimum when unconstrained minimum is below boxMin', () => {
      const res = evaluateBoxConstrainedOptimization(3, 5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isAtBoundary).toBe(true);
      expect(res.value.activeConstraint).toBe('lower-bound');
      expect(res.value.constrainedMin.x).toBe(3);
      expect(res.value.constrainedMin.y).toBeCloseTo(1.25, 4);
    });

    it('identifies interior zero-gradient minimum when box encloses unconstrained minimum', () => {
      const res = evaluateBoxConstrainedOptimization(1, 4);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isAtBoundary).toBe(false);
      expect(res.value.activeConstraint).toBe('none');
      expect(res.value.constrainedMin.x).toBe(2.5);
      expect(res.value.constrainedMin.y).toBe(1.0);
    });

    it('rejects invalid box range', () => {
      const res = evaluateBoxConstrainedOptimization(3, 2);
      expect(res.ok).toBe(false);
      if (res.ok) return;
      expect(res.issues[0]?.code).toBe('DOMAIN');
    });
  });
});
