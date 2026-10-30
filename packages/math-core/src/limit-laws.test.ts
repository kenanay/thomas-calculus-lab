import {describe, expect, it} from 'vitest';
import {
  compareNumericalStability,
  evaluateLimitLaws,
  evaluateSqueezePoint,
  generateApproachingTable,
  LIMIT_CATALOG,
  sampleLimitModelPoints
} from './limit-laws';

describe('Thomas 2.2 Limit of a Function and Limit Laws', () => {
  describe('Rational Function with Hole: f(x) = (x^2 - 1) / (x - 1)', () => {
    it('is undefined at x = 1 (removable discontinuity) but approaching values converge to 2', () => {
      const model = LIMIT_CATALOG['rational-hole'];
      expect(model.fn(1.0)).toBeNull();

      const table = generateApproachingTable('rational-hole', 1.0, [0.1, 0.01, 0.001]);
      expect(table.length).toBe(3);

      // Delta = 0.1: left = 0.9 -> y = 1.9, right = 1.1 -> y = 2.1
      expect(table[0]?.xLeft).toBeCloseTo(0.9, 6);
      expect(table[0]?.yLeft).toBeCloseTo(1.9, 6);
      expect(table[0]?.xRight).toBeCloseTo(1.1, 6);
      expect(table[0]?.yRight).toBeCloseTo(2.1, 6);

      // Delta = 0.001: left = 0.999 -> y = 1.999, right = 1.001 -> y = 2.001
      expect(table[2]?.yLeft).toBeCloseTo(1.999, 6);
      expect(table[2]?.yRight).toBeCloseTo(2.001, 6);
    });
  });

  describe('Conjugate and Catastrophic Cancellation (Thomas p. 69)', () => {
    it('computes exact analytic limit 0.05 (1/20) at x -> 0', () => {
      const compModerate = compareNumericalStability(0.1);
      expect(compModerate.analyticLimit).toBeCloseTo(0.05, 6);
      expect(compModerate.stabilizedValue).toBeCloseTo(0.05, 3);
      expect(compModerate.hasSufferedCancellation).toBe(false);

      // At x = 1e-7, naive floating point arithmetic collapses to 0!
      const compExtreme = compareNumericalStability(1e-7);
      expect(compExtreme.naiveValue).toBe(0.0);
      expect(compExtreme.stabilizedValue).toBeCloseTo(0.05, 6);
      expect(compExtreme.hasSufferedCancellation).toBe(true);
      expect(compExtreme.explanationTr).toContain('çıkarma işlemi float mantis bitlerini sıfırlamış');
    });
  });

  describe('Squeeze / Sandwich Theorem: 1 - x^2/6 <= (sin x)/x <= 1', () => {
    it('validates lower <= middle <= upper and convergence to 1 at x = 0', () => {
      const pt = evaluateSqueezePoint(0.5);
      expect(pt.lower).toBeCloseTo(1 - 0.25 / 6, 5);
      expect(pt.upper).toBe(1.0);
      expect(pt.middle).toBeCloseTo(Math.sin(0.5) / 0.5, 5);
      expect(pt.lower).toBeLessThan(pt.middle!);
      expect(pt.middle!).toBeLessThan(pt.upper);

      // Close to x = 0
      const closePt = evaluateSqueezePoint(0.01);
      expect(closePt.gap).toBeLessThan(0.0001);
      expect(closePt.isSqueezed).toBe(true);
      expect(closePt.middle).toBeCloseTo(1.0, 4);
    });
  });

  describe('Fundamental Limit Laws', () => {
    it('verifies Sum, Difference, Product, Quotient and Power rules at x -> 2', () => {
      // f(x) = 2x + 1 -> f(2) = 5
      // g(x) = x^2 - 3 -> g(2) = 1
      const laws = evaluateLimitLaws(2.0);
      expect(laws.fLimit).toBe(5.0);
      expect(laws.gLimit).toBe(1.0);
      expect(laws.sumLimit).toBe(6.0); // 5 + 1
      expect(laws.diffLimit).toBe(4.0); // 5 - 1
      expect(laws.constantMultipleLimit).toBe(15.0); // 3 * 5
      expect(laws.productLimit).toBe(5.0); // 5 * 1
      expect(laws.quotientLimit).toBe(5.0); // 5 / 1
      expect(laws.powerLimit).toBe(25.0); // 5^2
    });

    it('returns null for quotient limit when denominator limit is 0', () => {
      // g(x) = x^2 - 3 = 0 when x = sqrt(3) ~ 1.7320508
      const laws = evaluateLimitLaws(Math.sqrt(3));
      expect(laws.gLimit).toBeCloseTo(0.0, 9);
      expect(laws.quotientLimit).toBeNull();
    });
  });

  describe('Curve Sampling', () => {
    it('samples valid points and identifies hole at (1, 2) for rational-hole', () => {
      const sampled = sampleLimitModelPoints('rational-hole', -1.0, 3.0, 60);
      expect(sampled.curve.length).toBeGreaterThan(50);
      expect(sampled.hole).toEqual({x: 1.0, y: 2.0});
    });

    it('samples lower and upper bounds for squeeze model', () => {
      const sampled = sampleLimitModelPoints('squeeze-sinc', -3.0, 3.0, 60);
      expect(sampled.lower).toBeDefined();
      expect(sampled.upper).toBeDefined();
      expect(sampled.hole).toEqual({x: 0.0, y: 1.0});
    });
  });
});
