import { describe, expect, it } from 'vitest';
import {
  calculateSubstitutionState,
  simulateNormalizingFlow1D,
} from './substitution-method';

describe('Substitution Method for Indefinite Integrals (Thomas 5.5)', () => {
  describe('Canonical Model 1: Polynomial Root Substitution (Golden Case)', () => {
    it('evaluates golden values and verifies derivative matching at x = 1.0', () => {
      const state = calculateSubstitutionState('sub-poly-root', 1.0);

      expect(state.x).toBe(1.0);
      expect(state.u).toBe(2.0); // u = 1 + 1^2 = 2
      expect(state.uDerivative).toBe(2.0); // du/dx = 2(1) = 2

      // f(1) = 2(1) * sqrt(1 + 1) = 2 * sqrt(2) ≈ 2.828427
      const expectedIntegrand = 2 * Math.SQRT2;
      expect(state.integrandValue).toBeCloseTo(expectedIntegrand, 5);

      // F(1) = (2/3) * (2)^(1.5) = (4 * sqrt(2)) / 3 ≈ 1.885618
      const expectedAntiderivative = (4 * Math.SQRT2) / 3;
      expect(state.antiderivativeValue).toBeCloseTo(expectedAntiderivative, 5);

      // Derivative verification F'(x) = f(x)
      expect(state.analyticalDerivative).toBeCloseTo(expectedIntegrand, 5);
      expect(state.numericalDerivative).toBeCloseTo(expectedIntegrand, 4);
      expect(state.derivativeError).toBeLessThan(1e-5);
    });

    it('generates 5 sequential didactic steps', () => {
      const state = calculateSubstitutionState('sub-poly-root', 1.0);
      expect(state.steps.length).toBe(5);
      expect(state.steps[0]!.stepNumber).toBe(1);
      expect(state.steps[4]!.stepNumber).toBe(5);
      expect(state.steps[0]!.mathLatex).toContain('1 + x^2');
      expect(state.steps[4]!.explanationTr).toContain("F'(x)");
    });
  });

  describe('Canonical Model 2: Trigonometric Inner Substitution', () => {
    it('evaluates integral 3x^2 cos(x^3) dx and verifies derivative', () => {
      const state = calculateSubstitutionState('sub-trig-inner', 1.0);

      expect(state.u).toBe(1.0); // u = 1^3 = 1
      expect(state.uDerivative).toBe(3.0); // 3(1^2) = 3

      // f(1) = 3 * 1 * cos(1) ≈ 1.620907
      expect(state.integrandValue).toBeCloseTo(3 * Math.cos(1), 5);
      // F(1) = sin(1) ≈ 0.841471
      expect(state.antiderivativeValue).toBeCloseTo(Math.sin(1), 5);

      // Derivative error check
      expect(state.derivativeError).toBeLessThan(1e-5);
    });
  });

  describe('Canonical Model 3: Shifted Rational Substitution', () => {
    it('evaluates integral x sqrt(2x + 1) dx with algebraic shift x = (u - 1)/2', () => {
      const state = calculateSubstitutionState('sub-rational-shift', 1.0);

      expect(state.u).toBe(3.0); // u = 2(1) + 1 = 3
      expect(state.uDerivative).toBe(2.0);

      // f(1) = 1 * sqrt(3) ≈ 1.732051
      expect(state.integrandValue).toBeCloseTo(Math.sqrt(3), 5);

      // F(1) = 0.1 * 3^(2.5) - (1/6) * 3^(1.5) = (9*sqrt(3))/10 - (3*sqrt(3))/6 = 2*sqrt(3)/5 ≈ 0.692820
      const expectedF = (2 * Math.sqrt(3)) / 5;
      expect(state.antiderivativeValue).toBeCloseTo(expectedF, 5);

      expect(state.derivativeError).toBeLessThan(1e-5);
    });
  });

  describe('Canonical Model 4: Rational Logarithmic Substitution', () => {
    it('evaluates integral 2x / (x^2 + 1) dx to ln(x^2 + 1)', () => {
      const state = calculateSubstitutionState('sub-exponential-log', 1.0);

      expect(state.u).toBe(2.0); // u = 1 + 1 = 2
      // f(1) = 2(1) / (1 + 1) = 1.0
      expect(state.integrandValue).toBe(1.0);
      // F(1) = ln(2) ≈ 0.693147
      expect(state.antiderivativeValue).toBeCloseTo(Math.LN2, 5);

      expect(state.derivativeError).toBeLessThan(1e-5);
    });
  });

  describe('Normalizing Flow Simulation (AI Bridge)', () => {
    it('simulates invertible density transformation and verifies Jacobian scaling', () => {
      const flow = simulateNormalizingFlow1D([-1.0, 0.0, 1.0]);

      expect(flow.points.length).toBe(3);
      for (const pt of flow.points) {
        // p_X(x) must equal p_Z(z) * |jacobian|
        expect(pt.px).toBeCloseTo(pt.pz * Math.abs(pt.jacobian), 6);
      }
    });
  });

  describe('Validation and Edge Cases', () => {
    it('throws error for unknown model id', () => {
      // @ts-expect-error testing invalid ID
      expect(() => calculateSubstitutionState('invalid-sub-id', 1.0)).toThrow(
        /Geçersiz değişken değiştirme model kimliği/
      );
    });
  });
});
