import {describe, expect, it} from 'vitest';
import {
  NATURAL_E,
  computeCompoundLimitStep,
  computeSoftmax,
  evaluateExponential,
  generateExponentialCurve,
  getExponentialBehavior,
  getTangentSlopeAtZero
} from './exponential';

describe('Thomas 1.5 Exponential Functions Math Core', () => {
  describe('evaluateExponential', () => {
    it('hesaplar a^x değerlerini doğru biçimde türetir', () => {
      expect(evaluateExponential(2, 0)).toBe(1);
      expect(evaluateExponential(2, 3)).toBe(8);
      expect(evaluateExponential(2, -1)).toBe(0.5);
      expect(evaluateExponential(0.5, 2)).toBe(0.25);
      expect(evaluateExponential(0.5, -1)).toBe(2);
      expect(evaluateExponential(Math.E, 1)).toBeCloseTo(NATURAL_E, 6);
    });

    it('sıfır veya negatif taban verildiğinde RangeError fırlatır', () => {
      expect(() => evaluateExponential(0, 2)).toThrow(RangeError);
      expect(() => evaluateExponential(-2, 2)).toThrow(RangeError);
    });
  });

  describe('getExponentialBehavior', () => {
    it('büyüme, azalma ve sabit durumlarını doğru sınıflandırır', () => {
      expect(getExponentialBehavior(2.5)).toBe('growth');
      expect(getExponentialBehavior(10)).toBe('growth');
      expect(getExponentialBehavior(0.5)).toBe('decay');
      expect(getExponentialBehavior(0.1)).toBe('decay');
      expect(getExponentialBehavior(1.0)).toBe('constant');
    });
  });

  describe('getTangentSlopeAtZero', () => {
    it('doğal taban e için x=0 noktasındaki teğet eğimi tam 1.0 değerindedir', () => {
      const slopeE = getTangentSlopeAtZero(Math.E);
      expect(slopeE).toBeCloseTo(1.0, 9);
    });

    it('farklı tabanlar için ln(a) eğimini hesaplar', () => {
      expect(getTangentSlopeAtZero(2)).toBeCloseTo(Math.log(2), 6);
      expect(getTangentSlopeAtZero(10)).toBeCloseTo(Math.log(10), 6);
      expect(getTangentSlopeAtZero(0.5)).toBeCloseTo(Math.log(0.5), 6);
    });
  });

  describe('generateExponentialCurve', () => {
    it('eğri noktalarını ve pivot noktasını (0, 1) eksiksiz üretir', () => {
      const curve = generateExponentialCurve(2, -2, 2, 5);
      expect(curve.base).toBe(2);
      expect(curve.behavior).toBe('growth');
      expect(curve.pivotPoint).toEqual({x: 0, y: 1});
      expect(curve.points).toHaveLength(5);
      expect(curve.points[0]).toEqual({x: -2, y: 0.25});
      expect(curve.points[2]).toEqual({x: 0, y: 1});
      expect(curve.points[4]).toEqual({x: 2, y: 4});
    });
  });

  describe('computeCompoundLimitStep', () => {
    it('(1 + 1/n)^n dizisinin e sayısına yakınsadığını doğrular', () => {
      const step1 = computeCompoundLimitStep(1);
      expect(step1.approximation).toBe(2);

      const step100 = computeCompoundLimitStep(100);
      expect(step100.approximation).toBeCloseTo(2.70481, 4);

      const step1M = computeCompoundLimitStep(1000000);
      expect(step1M.approximation).toBeCloseTo(NATURAL_E, 4);
      expect(step1M.error).toBeLessThan(step100.error);
    });
  });

  describe('computeSoftmax (AI Bridge)', () => {
    it('eşit logitlerde düzgün dağılım ve maksimum entropi üretir', () => {
      const res = computeSoftmax([1, 1, 1]);
      expect(res.probabilities).toHaveLength(3);
      expect(res.probabilities[0]).toBeCloseTo(1 / 3, 5);
      expect(res.probabilities[1]).toBeCloseTo(1 / 3, 5);
      expect(res.probabilities[2]).toBeCloseTo(1 / 3, 5);
      expect(res.sumProbabilities).toBeCloseTo(1.0, 6);
    });

    it('sıcaklık T parametresi dağılımın keskinliğini yönetir', () => {
      const logits = [3.0, 1.0, 0.2];
      const warm = computeSoftmax(logits, 1.0);
      const hot = computeSoftmax(logits, 5.0);
      const cold = computeSoftmax(logits, 0.2);

      // Higher temperature increases entropy
      expect(hot.entropy).toBeGreaterThan(warm.entropy);
      expect(warm.entropy).toBeGreaterThan(cold.entropy);

      // Cold temperature concentrates probability on argmax (index 0)
      expect(cold.probabilities[0]).toBeGreaterThan(0.99);
    });

    it('büyük logitlerde (z > 700) numerik taşma koruması sağlar', () => {
      const hugeLogits = [1000, 1002, 998];
      const res = computeSoftmax(hugeLogits);

      expect(res.overflowProtected).toBe(true);
      expect(res.sumProbabilities).toBeCloseTo(1.0, 6);
      expect(Number.isFinite(res.probabilities[0]!)).toBe(true);
      expect(Number.isFinite(res.probabilities[1]!)).toBe(true);
      expect(Number.isFinite(res.probabilities[2]!)).toBe(true);
      // Index 1 is largest
      expect(res.probabilities[1]!).toBeGreaterThan(res.probabilities[0]!);
    });
  });
});
