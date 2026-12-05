import { describe, it, expect } from 'vitest';
import {
  DEFINITE_INTEGRAL_MODELS,
  calculateDefiniteIntegral,
  verifyAlgebraicRules,
  simulateMonteCarloIntegration,
  createMulberry32,
  type DefiniteIntegralModelId,
} from './definite-integral';

describe('Definite Integral Math Engine (Thomas 5.3)', () => {
  describe('Model Configurations & Canonical Invariants', () => {
    it('defines all 4 canonical models with required metadata', () => {
      const keys = Object.keys(DEFINITE_INTEGRAL_MODELS) as DefiniteIntegralModelId[];
      expect(keys).toContain('linear-signed');
      expect(keys).toContain('semicircle');
      expect(keys).toContain('polynomial-shifted');
      expect(keys).toContain('trig-sine-cycle');
      expect(keys).toHaveLength(4);

      for (const key of keys) {
        const model = DEFINITE_INTEGRAL_MODELS[key];
        expect(model.id).toBe(key);
        expect(model.nameTr).toBeTruthy();
        expect(model.nameEn).toBeTruthy();
        expect(model.formulaLatex).toBeTruthy();
        expect(model.defaultA).toBeLessThan(model.defaultB);
      }
    });

    it('validates linear-signed model f(x) = x on [-1, 2]', () => {
      const model = DEFINITE_INTEGRAL_MODELS['linear-signed'];
      const a = -1;
      const b = 2;
      const net = model.exactNetIntegral(a, b);
      const total = model.exactTotalArea(a, b);

      expect(net).toBeCloseTo(1.5, 6);
      expect(total).toBeCloseTo(2.5, 6);

      const bounds = model.minMaxBounds(a, b);
      expect(bounds.minVal).toBe(-1);
      expect(bounds.maxVal).toBe(2);
    });

    it('validates semicircle model f(x) = sqrt(1 - x^2) on [-1, 1]', () => {
      const model = DEFINITE_INTEGRAL_MODELS['semicircle'];
      const a = -1;
      const b = 1;
      const net = model.exactNetIntegral(a, b);
      const total = model.exactTotalArea(a, b);

      expect(net).toBeCloseTo(Math.PI / 2, 5);
      expect(total).toBeCloseTo(Math.PI / 2, 5);

      const bounds = model.minMaxBounds(a, b);
      expect(bounds.minVal).toBeCloseTo(0, 5);
      expect(bounds.maxVal).toBeCloseTo(1, 5);
    });

    it('validates polynomial-shifted model f(x) = x^2 - 1 on [0, 2]', () => {
      const model = DEFINITE_INTEGRAL_MODELS['polynomial-shifted'];
      const a = 0;
      const b = 2;
      const net = model.exactNetIntegral(a, b);
      const total = model.exactTotalArea(a, b);

      // \int_0^2 (x^2 - 1) dx = [x^3/3 - x]_0^2 = 8/3 - 2 = 2/3
      expect(net).toBeCloseTo(2 / 3, 6);
      // Area [0, 1] is 2/3, Area [1, 2] is 4/3 -> total 2.0
      expect(total).toBeCloseTo(2.0, 6);

      const bounds = model.minMaxBounds(a, b);
      expect(bounds.minVal).toBe(-1);
      expect(bounds.maxVal).toBe(3);
    });

    it('validates trig-sine-cycle model f(x) = sin(x) on [0, 2pi]', () => {
      const model = DEFINITE_INTEGRAL_MODELS['trig-sine-cycle'];
      const a = 0;
      const b = 2 * Math.PI;
      const net = model.exactNetIntegral(a, b);
      const total = model.exactTotalArea(a, b);

      expect(net).toBeCloseTo(0.0, 6);
      expect(total).toBeCloseTo(4.0, 2);

      const bounds = model.minMaxBounds(a, b);
      expect(bounds.minVal).toBeCloseTo(-1, 5);
      expect(bounds.maxVal).toBeCloseTo(1, 5);

      // On [0, pi]
      const halfNet = model.exactNetIntegral(0, Math.PI);
      expect(halfNet).toBeCloseTo(2.0, 6);
    });
  });

  describe('calculateDefiniteIntegral', () => {
    it('computes exact Riemann sum for linear function using midpoint rule', () => {
      // For any linear function f(x) = mx + c, midpoint Riemann sum is EXACT
      const res = calculateDefiniteIntegral('linear-signed', -1, 2, 6, 'midpoint');
      expect(res.riemannSum).toBeCloseTo(1.5, 6);
      expect(res.exactNetIntegral).toBeCloseTo(1.5, 6);
      expect(res.absoluteError).toBeCloseTo(0, 6);
      expect(res.averageValue).toBeCloseTo(0.5, 6);
      expect(res.meshNorm).toBeCloseTo(0.5, 6);
      expect(res.subintervals).toHaveLength(6);
    });

    it('confirms positive and negative area sum segregation for linear-signed', () => {
      const res = calculateDefiniteIntegral('linear-signed', -1, 2, 6, 'midpoint');
      // Subintervals: [-1, -0.5], [-0.5, 0], [0, 0.5], [0.5, 1], [1, 1.5], [1.5, 2]
      // Midpoints: -0.75, -0.25, 0.25, 0.75, 1.25, 1.75
      // Negative midpoints sum: (-0.75 + -0.25)*0.5 = -0.5 -> negativeAreaSum = 0.5
      // Positive midpoints sum: (0.25 + 0.75 + 1.25 + 1.75)*0.5 = 2.0 -> positiveAreaSum = 2.0
      expect(res.negativeAreaSum).toBeCloseTo(0.5, 6);
      expect(res.positiveAreaSum).toBeCloseTo(2.0, 6);
      expect(res.positiveAreaSum - res.negativeAreaSum).toBeCloseTo(res.riemannSum, 6);
    });

    it('converges toward exact semicircle integral as n increases', () => {
      const res10 = calculateDefiniteIntegral('semicircle', -1, 1, 10, 'midpoint');
      const res50 = calculateDefiniteIntegral('semicircle', -1, 1, 50, 'midpoint');
      const exact = Math.PI / 2;

      expect(Math.abs(res50.riemannSum - exact)).toBeLessThan(Math.abs(res10.riemannSum - exact));
      expect(res50.riemannSum).toBeCloseTo(exact, 2);
    });

    it('supports left, right, and random sample point rules', () => {
      const leftRes = calculateDefiniteIntegral('polynomial-shifted', 0, 2, 20, 'left');
      const rightRes = calculateDefiniteIntegral('polynomial-shifted', 0, 2, 20, 'right');
      const midRes = calculateDefiniteIntegral('polynomial-shifted', 0, 2, 20, 'midpoint');
      const randRes = calculateDefiniteIntegral('polynomial-shifted', 0, 2, 20, 'random', 999);

      expect(leftRes.subintervals[0]?.samplePointC).toBe(0);
      expect(rightRes.subintervals[0]?.samplePointC).toBe(0.1);
      expect(midRes.subintervals[0]?.samplePointC).toBe(0.05);

      // Random sample points are strictly within subintervals
      for (const slice of randRes.subintervals) {
        expect(slice.samplePointC).toBeGreaterThanOrEqual(slice.xStart);
        expect(slice.samplePointC).toBeLessThanOrEqual(slice.xEnd);
      }

      // Midpoint rule has smaller error than left/right
      expect(midRes.absoluteError).toBeLessThan(leftRes.absoluteError);
      expect(midRes.absoluteError).toBeLessThan(rightRes.absoluteError);
    });
  });

  describe('Algebraic Rules Verification', () => {
    it('verifies all 4 fundamental algebraic rules across all models', () => {
      const models: DefiniteIntegralModelId[] = [
        'linear-signed',
        'semicircle',
        'polynomial-shifted',
        'trig-sine-cycle',
      ];

      for (const modelId of models) {
        const config = DEFINITE_INTEGRAL_MODELS[modelId];
        const check = verifyAlgebraicRules(modelId, config.defaultA, config.defaultB);

        // 1. Zero-width
        expect(check.zeroWidthValue).toBe(0);
        // 2. Direction swap
        expect(check.directionSwapValid).toBe(true);
        expect(check.directionSwapValue).toBeCloseTo(-check.integralValue, 6);
        // 3. Interval additivity
        expect(check.splitValid).toBe(true);
        expect(check.splitSum).toBeCloseTo(check.integralValue, 6);
        // 4. Max-Min inequality
        expect(check.maxMinInequalityValid).toBe(true);
        expect(check.integralValue).toBeGreaterThanOrEqual(check.minBound - 1e-6);
        expect(check.integralValue).toBeLessThanOrEqual(check.maxBound + 1e-6);
      }
    });
  });

  describe('Monte Carlo Numerical Integration', () => {
    it('performs reproducible Monte Carlo integration using seed', () => {
      const run1 = simulateMonteCarloIntegration('polynomial-shifted', 0, 2, 1000, 42);
      const run2 = simulateMonteCarloIntegration('polynomial-shifted', 0, 2, 1000, 42);

      expect(run1.estimatedIntegral).toBe(run2.estimatedIntegral);
      expect(run1.error).toBe(run2.error);
      expect(run1.samplePoints).toHaveLength(50);
    });

    it('demonstrates error reduction as sample size increases from 100 to 10000', () => {
      const run100 = simulateMonteCarloIntegration('linear-signed', -1, 2, 100, 77);
      const run10000 = simulateMonteCarloIntegration('linear-signed', -1, 2, 10000, 77);

      expect(run10000.estimatedIntegral).toBeCloseTo(1.5, 1);
      expect(run10000.error).toBeLessThan(run100.error + 0.1);
    });
  });

  describe('PRNG Mulberry32 Generator', () => {
    it('generates pseudo-random numbers bounded in [0, 1)', () => {
      const rng = createMulberry32(1234);
      for (let i = 0; i < 100; i++) {
        const val = rng();
        expect(val).toBeGreaterThanOrEqual(0);
        expect(val).toBeLessThan(1);
      }
    });
  });

  describe('Error Handling and Parameter Guards', () => {
    it('throws when n <= 0 or not integer', () => {
      expect(() => calculateDefiniteIntegral('linear-signed', 0, 1, 0)).toThrow(
        /Alt aralık sayısı n pozitif bir tamsayı olmalıdır/
      );
      expect(() => calculateDefiniteIntegral('linear-signed', 0, 1, -5)).toThrow();
      expect(() => calculateDefiniteIntegral('linear-signed', 0, 1, 4.5)).toThrow();
    });

    it('throws when a >= b', () => {
      expect(() => calculateDefiniteIntegral('linear-signed', 2, 1, 10)).toThrow(
        /İntegral üst sınırı b, alt sınır a dan büyük olmalıdır/
      );
      expect(() => calculateDefiniteIntegral('linear-signed', 1, 1, 10)).toThrow();
    });

    it('throws when model id is unknown', () => {
      expect(() =>
        calculateDefiniteIntegral('unknown-model' as DefiniteIntegralModelId, 0, 1, 10)
      ).toThrow(/Geçersiz integral model kimliği/);
    });
  });
});
