import { describe, expect, it } from 'vitest';
import {
  calculateFTCState,
  FTC_MODELS,
  simulateNeuralODE,
} from './fundamental-theorem';

describe('Fundamental Theorem of Calculus (Thomas 5.4)', () => {
  describe('Canonical Model 1: Parabola Accumulation f(t) = t^2', () => {
    it('verifies FTC Part 1 and Golden Case at x = 2', () => {
      const state = calculateFTCState('ftc-parabola-accum', 2.0);

      expect(state.x).toBe(2.0);
      expect(state.currentIntegrandValue).toBe(4.0);
      // F(2) = 2^3 / 3 = 8/3 ≈ 2.666667
      expect(state.accumulationValue).toBeCloseTo(8 / 3, 5);
      // F'(2) = 2^2 = 4.0 = f(2)
      expect(state.analyticalDerivative).toBe(4.0);
      expect(state.numericalDerivative).toBeCloseTo(4.0, 4);
      expect(state.derivativeError).toBeLessThan(1e-5);
    });

    it('verifies FTC Part 2 evaluation on [0, 3]', () => {
      const state = calculateFTCState('ftc-parabola-accum', 3.0);
      // \int_0^3 t^2 dt = 3^3 / 3 - 0 = 9.0
      expect(state.ftc2Integral).toBeCloseTo(9.0, 6);
      expect(state.accumulationValue).toBeCloseTo(9.0, 6);
    });

    it('generates valid tangent line data', () => {
      const state = calculateFTCState('ftc-parabola-accum', 2.0);
      expect(state.tangentLine.slope).toBe(4.0);
      expect(state.tangentLine.y).toBeCloseTo(8 / 3, 5);
      expect(state.tangentLine.xStart).toBeLessThan(2.0);
      expect(state.tangentLine.xEnd).toBeGreaterThan(2.0);
    });
  });

  describe('Canonical Model 2: Trigonometric Wave f(t) = cos(t)', () => {
    it('verifies area peaks at x = pi/2 and derivative is zero', () => {
      const state = calculateFTCState('ftc-trig-sine', Math.PI / 2);

      // F(pi/2) = sin(pi/2) = 1.0
      expect(state.accumulationValue).toBeCloseTo(1.0, 6);
      // F'(pi/2) = cos(pi/2) = 0.0
      expect(state.analyticalDerivative).toBeCloseTo(0.0, 6);
      expect(state.numericalDerivative).toBeCloseTo(0.0, 4);
      expect(state.derivativeError).toBeLessThan(1e-4);
    });

    it('verifies full cycle integral [0, 2pi] is zero', () => {
      const state = calculateFTCState('ftc-trig-sine', 2 * Math.PI);
      expect(state.ftc2Integral).toBeCloseTo(0.0, 6);
      expect(state.accumulationValue).toBeCloseTo(0.0, 6);
    });
  });

  describe('Canonical Model 3: Leibniz Chain Rule Upper Bound F(x) = int_1^(x^2) sqrt(t+3) dt', () => {
    it('computes correct chain rule derivative F\'(x) = f(u(x)) * u\'(x) at x = 1', () => {
      const state = calculateFTCState('ftc-chain-rule-upper', 1.0);

      expect(state.hasChainRule).toBe(true);
      expect(state.chainRuleComponents).toBeDefined();
      expect(state.chainRuleComponents?.uVal).toBe(1.0);
      expect(state.chainRuleComponents?.uPrimeVal).toBe(2.0);
      expect(state.chainRuleComponents?.fAtUVal).toBe(2.0); // sqrt(1+3) = 2

      // F'(1) = sqrt(1+3) * 2(1) = 2 * 2 = 4.0
      expect(state.analyticalDerivative).toBe(4.0);
      expect(state.numericalDerivative).toBeCloseTo(4.0, 3);
      expect(state.derivativeError).toBeLessThan(1e-3);
    });

    it('evaluates accumulation correctly at x = 1.0 (empty integral since lower=1, upper=1)', () => {
      const state = calculateFTCState('ftc-chain-rule-upper', 1.0);
      expect(state.accumulationValue).toBeCloseTo(0.0, 6);
    });
  });

  describe('Canonical Model 4: Kinematics & Net Change v(t) = 3t^2 - 12', () => {
    it('analyzes net displacement vs total distance traveled', () => {
      const model = FTC_MODELS['ftc-velocity-displacement'];
      expect(model.netChangeAnalysis).toBeDefined();

      const analysis = model.netChangeAnalysis!(0, 4);
      // Net change s(4) - s(0) = (64 - 48) - 0 = +16
      expect(analysis.netChange).toBe(16.0);
      // Turning point at t = 2 (where v(t) = 0):
      // s(2) = 8 - 24 = -16. Distance = | -16 - 0 | + | 16 - (-16) | = 16 + 32 = 48
      expect(analysis.totalDistance).toBe(48.0);
      expect(analysis.turningPoints).toEqual([2.0]);
    });

    it('calculates state at turning point t = 2', () => {
      const state = calculateFTCState('ftc-velocity-displacement', 2.0);
      expect(state.currentIntegrandValue).toBe(0.0);
      expect(state.accumulationValue).toBe(-16.0);
      expect(state.analyticalDerivative).toBe(0.0);
      expect(state.numericalDerivative).toBeCloseTo(0.0, 4);
    });
  });

  describe('Neural ODE Simulator (AI / Continuous Limit Bridge)', () => {
    it('simulates RK4 trajectory and continuous flow', () => {
      const sim = simulateNeuralODE([0, 2], 1.0, 40);

      expect(sim.trajectory.length).toBe(41);
      expect(sim.trajectory[0]!.t).toBe(0);
      expect(sim.trajectory[0]!.z).toBe(1.0);
      expect(sim.trajectory[40]!.t).toBe(2.0);

      // Final state must equal initial state + accumulated flow
      expect(sim.finalZ).toBeCloseTo(sim.initialZ + sim.accumulatedFlow, 6);
    });
  });

  describe('Validation and Edge Cases', () => {
    it('throws error for unknown model id', () => {
      // @ts-expect-error testing invalid ID
      expect(() => calculateFTCState('invalid-model', 1.0)).toThrow(/Geçersiz FTC model kimliği/);
    });

    it('throws error for x out of range [a, b]', () => {
      expect(() => calculateFTCState('ftc-parabola-accum', -1.0)).toThrow(/aralığında olmalıdır/);
      expect(() => calculateFTCState('ftc-parabola-accum', 4.0)).toThrow(/aralığında olmalıdır/);
    });
  });
});
