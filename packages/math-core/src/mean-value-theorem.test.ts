import { describe, expect, it } from 'vitest';
import {
  evaluateLipschitzDescent,
  evaluateMeanValueTheorem,
  evaluateMVTFunctionAndDerivative,
  findInteriorMVTPoints,
  getMVTModelMeta,
  MVT_MODELS,
  type MVTModelId
} from './mean-value-theorem';

describe('The Mean Value Theorem Math Engine (Thomas 4.2)', () => {
  it('exposes exactly 5 models with valid metadata', () => {
    expect(MVT_MODELS).toHaveLength(5);
    const meta = getMVTModelMeta('parabola');
    expect(meta.id).toBe('parabola');
    expect(meta.formulaLatex).toContain('x^2');

    expect(() =>
      getMVTModelMeta('invalid-model' as unknown as MVTModelId)
    ).toThrow();
  });

  describe('Model evaluation & derivative', () => {
    it('evaluates parabola f(x) = x^2 and f\'(x) = 2x', () => {
      const at2 = evaluateMVTFunctionAndDerivative('parabola', 2);
      expect(at2.y).toBe(4);
      expect(at2.derivative).toBe(4);
    });

    it('evaluates cubic-rolle f(x) = x^3 - 3x', () => {
      const at1 = evaluateMVTFunctionAndDerivative('cubic-rolle', 1);
      expect(at1.y).toBe(-2);
      expect(at1.derivative).toBe(0);
    });

    it('evaluates square root f(x) = sqrt(x)', () => {
      const at4 = evaluateMVTFunctionAndDerivative('square-root', 4);
      expect(at4.y).toBe(2);
      expect(at4.derivative).toBe(0.25);
    });

    it('evaluates sine wave f(x) = sin(x)', () => {
      const atPiOver2 = evaluateMVTFunctionAndDerivative('sine-wave', Math.PI / 2);
      expect(atPiOver2.y).toBeCloseTo(1, 5);
      expect(atPiOver2.derivative).toBeCloseTo(0, 5);
    });

    it('evaluates absolute value corner f(x) = |x| with undefined derivative at 0', () => {
      const at0 = evaluateMVTFunctionAndDerivative('absolute-corner', 0);
      expect(at0.y).toBe(0);
      expect(at0.derivative).toBeNull();

      const atPos = evaluateMVTFunctionAndDerivative('absolute-corner', 2);
      expect(atPos.derivative).toBe(1);

      const atNeg = evaluateMVTFunctionAndDerivative('absolute-corner', -2);
      expect(atNeg.derivative).toBe(-1);
    });
  });

  describe('Interior c point detection', () => {
    it('finds c = 1 for parabola on (0, 2) where m_sec = 2', () => {
      const roots = findInteriorMVTPoints('parabola', 0, 2, 2);
      expect(roots).toHaveLength(1);
      expect(roots[0]).toBe(1);
    });

    it('finds two roots c = +/-1 for cubic on (-2, 2) when m_sec = 0', () => {
      const roots = findInteriorMVTPoints('cubic-rolle', -2, 2, 0);
      expect(roots).toHaveLength(2);
      expect(roots[0]).toBeCloseTo(-1, 5);
      expect(roots[1]).toBeCloseTo(1, 5);
    });

    it('finds c = 2.25 for square root on (1, 4) when m_sec = 1/3', () => {
      const roots = findInteriorMVTPoints('square-root', 1, 4, 1 / 3);
      expect(roots).toHaveLength(1);
      expect(roots[0]).toBeCloseTo(2.25, 4);
    });
  });

  describe('MVT & Rolle Analysis', () => {
    it('validates Golden Case 1: Parabola on [0, 2]', () => {
      const res = evaluateMeanValueTheorem('parabola', 0, 2);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.mvtApplies).toBe(true);
      expect(res.value.secantSlope).toBe(2);
      expect(res.value.interiorPointsC).toHaveLength(1);

      const pt = res.value.interiorPointsC[0]!;
      expect(pt.c).toBe(1);
      expect(pt.fOfC).toBe(1);
      expect(pt.derivativeAtC).toBe(2);
      expect(pt.tangentLine.slope).toBe(2);
      expect(pt.tangentLine.intercept).toBe(-1);
    });

    it('validates Golden Case 2: Square Root on [1, 4]', () => {
      const res = evaluateMeanValueTheorem('square-root', 1, 4);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.mvtApplies).toBe(true);
      expect(res.value.secantSlope).toBeCloseTo(1 / 3, 5);
      expect(res.value.interiorPointsC).toHaveLength(1);

      const pt = res.value.interiorPointsC[0]!;
      expect(pt.c).toBeCloseTo(2.25, 4);
      expect(pt.derivativeAtC).toBeCloseTo(1 / 3, 5);
    });

    it('validates Rolle condition on cubic [-sqrt(3), sqrt(3)]', () => {
      const sqrt3 = Math.sqrt(3);
      const res = evaluateMeanValueTheorem('cubic-rolle', -sqrt3, sqrt3);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isRolleCondition).toBe(true);
      expect(res.value.secantSlope).toBeCloseTo(0, 5);
      expect(res.value.interiorPointsC).toHaveLength(2);
      expect(res.value.interiorPointsC[0]!.c).toBeCloseTo(-1, 4);
      expect(res.value.interiorPointsC[1]!.c).toBeCloseTo(1, 4);
    });

    it('flags broken hypothesis for absolute-corner on [-1, 2]', () => {
      const res = evaluateMeanValueTheorem('absolute-corner', -1, 2);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isDifferentiableOnInterior).toBe(false);
      expect(res.value.mvtApplies).toBe(false);
      expect(res.value.interiorPointsC).toHaveLength(0);
    });

    it('handles domain errors properly', () => {
      const badInterval = evaluateMeanValueTheorem('parabola', 3, 1);
      expect(badInterval.ok).toBe(false);

      const badSqrt = evaluateMeanValueTheorem('square-root', -2, 4);
      expect(badSqrt.ok).toBe(false);
    });
  });

  describe('Lipschitz Gradient Continuity & Optimization Bridge', () => {
    it('verifies optimal step eta <= 1/L', () => {
      const res = evaluateLipschitzDescent(2.0, 0.4);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isConvergent).toBe(true);
      expect(res.value.stepStatusTr).toContain('Monoton Azalma');
    });

    it('verifies oscillatory convergence for 1/L < eta < 2/L', () => {
      const res = evaluateLipschitzDescent(2.0, 0.8);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isConvergent).toBe(true);
      expect(res.value.stepStatusTr).toContain('Salınımlı');
    });

    it('detects divergence when eta >= 2/L', () => {
      const res = evaluateLipschitzDescent(2.0, 1.2);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isConvergent).toBe(false);
      expect(res.value.stepStatusTr).toContain('Iraksama');
    });

    it('rejects invalid parameters', () => {
      const res = evaluateLipschitzDescent(-1.0, 0.5);
      expect(res.ok).toBe(false);
    });
  });
});
