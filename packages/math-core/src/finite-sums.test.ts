import { describe, expect, it } from 'vitest';
import {
  FINITE_SUM_MODELS,
  calculateFiniteSum,
  evaluateExactArea,
  evaluateFiniteSumAntiderivative,
  evaluateFiniteSumFunction,
  getFiniteSumModel,
  simulateAUCMetrics,
} from './finite-sums';

describe('Finite Sums & Area Math Engine (Thomas 13e §5.1)', () => {
  it('defines 4 canonical models with complete metadata', () => {
    expect(FINITE_SUM_MODELS).toHaveLength(4);
    const ids = FINITE_SUM_MODELS.map((m) => m.id);
    expect(ids).toContain('thomas-parabola-inverted');
    expect(ids).toContain('standard-parabola');
    expect(ids).toContain('trig-sine');
    expect(ids).toContain('velocity-distance');
  });

  describe('evaluateFiniteSumFunction and evaluateExactArea', () => {
    it('evaluates Thomas inverted parabola f(x) = 1 - x^2 and its exact area on [0, 1]', () => {
      expect(evaluateFiniteSumFunction('thomas-parabola-inverted', 0.0)).toBeCloseTo(1.0);
      expect(evaluateFiniteSumFunction('thomas-parabola-inverted', 0.5)).toBeCloseTo(0.75);
      expect(evaluateFiniteSumFunction('thomas-parabola-inverted', 1.0)).toBeCloseTo(0.0);

      // Exact area: 2/3
      expect(evaluateExactArea('thomas-parabola-inverted', 0.0, 1.0)).toBeCloseTo(2 / 3);
    });

    it('evaluates standard parabola f(x) = x^2 and exact area on [0, 1]', () => {
      expect(evaluateFiniteSumFunction('standard-parabola', 0.0)).toBeCloseTo(0.0);
      expect(evaluateFiniteSumFunction('standard-parabola', 1.0)).toBeCloseTo(1.0);
      expect(evaluateExactArea('standard-parabola', 0.0, 1.0)).toBeCloseTo(1 / 3);
    });

    it('evaluates sine arch f(x) = sin(x) and exact area on [0, pi]', () => {
      expect(evaluateFiniteSumFunction('trig-sine', 0.0)).toBeCloseTo(0.0);
      expect(evaluateFiniteSumFunction('trig-sine', Math.PI / 2)).toBeCloseTo(1.0);
      expect(evaluateFiniteSumFunction('trig-sine', Math.PI)).toBeCloseTo(0.0);
      expect(evaluateExactArea('trig-sine', 0.0, Math.PI)).toBeCloseTo(2.0);
    });

    it('evaluates kinematics velocity v(t) = 3t^2 + 2t + 5 and displacement on [0, 2]', () => {
      expect(evaluateFiniteSumFunction('velocity-distance', 0.0)).toBeCloseTo(5.0);
      expect(evaluateFiniteSumFunction('velocity-distance', 2.0)).toBeCloseTo(21.0);
      // Integral on [0, 2]: [t^3 + t^2 + 5t]_0^2 = 8 + 4 + 10 = 22.0
      expect(evaluateExactArea('velocity-distance', 0.0, 2.0)).toBeCloseTo(22.0);
    });
  });

  describe('Golden Case: Thomas Parabola 1 - x^2 on [0, 1] with n = 4', () => {
    it('calculates LRAM (Upper Sum = 0.78125)', () => {
      const res = calculateFiniteSum('thomas-parabola-inverted', 'lram', 0.0, 1.0, 4);
      expect(res.dx).toBeCloseTo(0.25);
      expect(res.slices).toHaveLength(4);
      expect(res.estimatedArea).toBeCloseTo(0.78125);
      expect(res.isUpperSum).toBe(true);
      expect(res.isLowerSum).toBe(false);

      // Verify slice breakdown
      expect(res.slices[0]!.xSample).toBeCloseTo(0.0);
      expect(res.slices[0]!.height).toBeCloseTo(1.0);
      expect(res.slices[0]!.area).toBeCloseTo(0.25);

      expect(res.slices[1]!.xSample).toBeCloseTo(0.25);
      expect(res.slices[1]!.height).toBeCloseTo(0.9375);
      expect(res.slices[1]!.area).toBeCloseTo(0.234375);

      expect(res.slices[2]!.xSample).toBeCloseTo(0.5);
      expect(res.slices[2]!.height).toBeCloseTo(0.75);
      expect(res.slices[2]!.area).toBeCloseTo(0.1875);

      expect(res.slices[3]!.xSample).toBeCloseTo(0.75);
      expect(res.slices[3]!.height).toBeCloseTo(0.4375);
      expect(res.slices[3]!.area).toBeCloseTo(0.109375);
    });

    it('calculates RRAM (Lower Sum = 0.53125)', () => {
      const res = calculateFiniteSum('thomas-parabola-inverted', 'rram', 0.0, 1.0, 4);
      expect(res.estimatedArea).toBeCloseTo(0.53125);
      expect(res.isUpperSum).toBe(false);
      expect(res.isLowerSum).toBe(true);

      // RRAM sample points are 0.25, 0.5, 0.75, 1.0
      expect(res.slices[3]!.xSample).toBeCloseTo(1.0);
      expect(res.slices[3]!.height).toBeCloseTo(0.0);
      expect(res.slices[3]!.area).toBeCloseTo(0.0);
    });

    it('calculates MRAM (Midpoint Rule = 0.671875)', () => {
      const res = calculateFiniteSum('thomas-parabola-inverted', 'mram', 0.0, 1.0, 4);
      expect(res.estimatedArea).toBeCloseTo(0.671875);
      // MRAM is significantly closer to 2/3 (0.666667) than LRAM or RRAM
      expect(Math.abs(res.estimatedArea - 2 / 3)).toBeLessThan(0.006);
    });

    it('calculates Trapezoidal Rule (Average of LRAM & RRAM = 0.65625)', () => {
      const res = calculateFiniteSum('thomas-parabola-inverted', 'trapezoid', 0.0, 1.0, 4);
      expect(res.estimatedArea).toBeCloseTo(0.65625);
      expect(res.estimatedArea).toBeCloseTo((0.78125 + 0.53125) / 2);
    });

    it('satisfies the Sandwich Property: R_4 < Exact (2/3) < L_4', () => {
      const rram = calculateFiniteSum('thomas-parabola-inverted', 'rram', 0.0, 1.0, 4);
      const lram = calculateFiniteSum('thomas-parabola-inverted', 'lram', 0.0, 1.0, 4);
      const exact = 2 / 3;

      expect(rram.estimatedArea).toBeLessThan(exact);
      expect(lram.estimatedArea).toBeGreaterThan(exact);
      expect(rram.estimatedArea).toBeLessThan(lram.estimatedArea);
    });
  });

  describe('Monotonic Increasing Case: Standard Parabola x^2 on [0, 1]', () => {
    it('verifies that LRAM is lower sum and RRAM is upper sum for increasing function', () => {
      const lram = calculateFiniteSum('standard-parabola', 'lram', 0.0, 1.0, 4);
      const rram = calculateFiniteSum('standard-parabola', 'rram', 0.0, 1.0, 4);
      const mram = calculateFiniteSum('standard-parabola', 'mram', 0.0, 1.0, 4);
      const exact = 1 / 3;

      expect(lram.estimatedArea).toBeCloseTo(0.21875);
      expect(rram.estimatedArea).toBeCloseTo(0.46875);
      expect(mram.estimatedArea).toBeCloseTo(0.328125);

      expect(lram.isLowerSum).toBe(true);
      expect(rram.isUpperSum).toBe(true);
      expect(lram.estimatedArea).toBeLessThan(exact);
      expect(rram.estimatedArea).toBeGreaterThan(exact);
    });
  });

  describe('Convergence with Increasing n', () => {
    it('shows error reduction as n increases from 4 to 16 to 64', () => {
      const n4 = calculateFiniteSum('thomas-parabola-inverted', 'lram', 0.0, 1.0, 4);
      const n16 = calculateFiniteSum('thomas-parabola-inverted', 'lram', 0.0, 1.0, 16);
      const n64 = calculateFiniteSum('thomas-parabola-inverted', 'lram', 0.0, 1.0, 64);

      expect(n16.absoluteError).toBeLessThan(n4.absoluteError);
      expect(n64.absoluteError).toBeLessThan(n16.absoluteError);

      // At n = 64, error is small (< 0.01)
      expect(n64.absoluteError).toBeLessThan(0.01);
    });

    it('demonstrates that MRAM converges faster (O(1/n^2)) than LRAM (O(1/n))', () => {
      const lram16 = calculateFiniteSum('thomas-parabola-inverted', 'lram', 0.0, 1.0, 16);
      const mram16 = calculateFiniteSum('thomas-parabola-inverted', 'mram', 0.0, 1.0, 16);

      expect(mram16.absoluteError).toBeLessThan(lram16.absoluteError * 0.1);
    });
  });

  describe('AI Bridge: simulateAUCMetrics', () => {
    it('simulates trapezoidal AUC-ROC integration over discrete classifier thresholds', () => {
      const res = simulateAUCMetrics(10);
      expect(res.points).toHaveLength(11); // 0 to 10
      expect(res.points[0]!.fpr).toBeCloseTo(0.0);
      expect(res.points[10]!.fpr).toBeCloseTo(1.0);
      expect(res.points[10]!.tpr).toBeCloseTo(1.0);

      // Analytical AUC for sqrt(x) is 2/3 ≈ 0.666667
      expect(res.idealAUC).toBeCloseTo(2 / 3);
      // Trapezoidal sum on 10 intervals is close to 2/3
      expect(res.trapezoidalAUC).toBeGreaterThan(0.64);
      expect(res.trapezoidalAUC).toBeLessThan(0.68);
      expect(res.difference).toBeLessThan(0.03);
    });
  });

  describe('Antiderivative evaluation', () => {
    it('evaluates antiderivatives for polynomial and trig models', () => {
      expect(evaluateFiniteSumAntiderivative('thomas-parabola-inverted', 1)).toBeCloseTo(2 / 3);
      expect(evaluateFiniteSumAntiderivative('standard-parabola', 1)).toBeCloseTo(1 / 3);
    });
  });

  describe('Error handling', () => {
    it('throws for unknown model ID', () => {
      expect(() => getFiniteSumModel('non-existent' as unknown as Parameters<typeof getFiniteSumModel>[0])).toThrowError();
    });
  });
});
