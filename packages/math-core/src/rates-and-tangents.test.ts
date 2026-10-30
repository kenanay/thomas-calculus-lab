import {describe, expect, it} from 'vitest';
import {
  computeFiniteDifferences,
  computeSecantTangentState,
  sampleRatesCurvePoints
} from './rates-and-tangents';

describe('Thomas 2.1 Rates of Change and Tangents to Curves', () => {
  describe('Parabola f(x) = x^2 at x0 = 1', () => {
    it('calculates secant slopes that converge to tangent slope 2 as h -> 0', () => {
      const stateH1 = computeSecantTangentState('parabola', 1.0, 1.0);
      expect(stateH1.secantSlope).toBeCloseTo(3.0, 6);
      expect(stateH1.tangentSlope).toBeCloseTo(2.0, 6);
      expect(stateH1.error).toBeCloseTo(1.0, 6);

      const stateH01 = computeSecantTangentState('parabola', 1.0, 0.1);
      expect(stateH01.secantSlope).toBeCloseTo(2.1, 6);
      expect(stateH01.error).toBeCloseTo(0.1, 6);

      const stateH001 = computeSecantTangentState('parabola', 1.0, 0.001);
      expect(stateH001.secantSlope).toBeCloseTo(2.001, 6);
      expect(stateH001.error).toBeCloseTo(0.001, 6);
    });

    it('approaches tangent slope from below when h is negative', () => {
      const stateLeft = computeSecantTangentState('parabola', 1.0, -0.1);
      expect(stateLeft.secantSlope).toBeCloseTo(1.9, 6);
      expect(stateLeft.error).toBeCloseTo(0.1, 6);
    });

    it('safely handles h = 0 without crash or NaN', () => {
      const stateZero = computeSecantTangentState('parabola', 1.0, 0.0);
      expect(stateZero.isSingular).toBe(true);
      expect(stateZero.secantSlope).toBeNull();
      expect(stateZero.tangentSlope).toBeCloseTo(2.0, 6);
      expect(stateZero.tangentLine.m).toBeCloseTo(2.0, 6);
      expect(stateZero.tangentLine.b).toBeCloseTo(-1.0, 6); // y - 1 = 2(x - 1) -> y = 2x - 1
    });
  });

  describe('Galileo Free Fall Model s(t) = 4.9 t^2 at t = 2 (Thomas 2.1 example)', () => {
    it('verifies average velocities converge to instantaneous velocity 19.6 m/s', () => {
      // Interval [2, 3]: average velocity = 24.5 m/s
      const state1 = computeSecantTangentState('free-fall', 2.0, 1.0);
      expect(state1.secantSlope).toBeCloseTo(24.5, 6);
      expect(state1.tangentSlope).toBeCloseTo(19.6, 6);

      // Interval [2, 2.1]: average velocity = 20.09 m/s
      const state01 = computeSecantTangentState('free-fall', 2.0, 0.1);
      expect(state01.secantSlope).toBeCloseTo(20.09, 6);

      // Interval [2, 2.01]: average velocity = 19.649 m/s
      const state001 = computeSecantTangentState('free-fall', 2.0, 0.01);
      expect(state001.secantSlope).toBeCloseTo(19.649, 6);

      // Tangent slope is exact 19.6 m/s
      expect(state001.tangentSlope).toBeCloseTo(19.6, 6);
    });
  });

  describe('Cubic and Reciprocal Functions', () => {
    it('computes cubic f(x) = x^3 - x at x = 1 with f\'(1) = 2', () => {
      const state = computeSecantTangentState('cubic', 1.0, 0.01);
      expect(state.tangentSlope).toBeCloseTo(2.0, 6);
      expect(state.secantSlope).toBeCloseTo(2.0301, 4);
    });

    it('handles reciprocal function f(x) = 1/x at x = 2 with f\'(2) = -0.25', () => {
      const state = computeSecantTangentState('reciprocal', 2.0, 0.1);
      expect(state.tangentSlope).toBeCloseTo(-0.25, 6);
      expect(state.secantSlope).toBeCloseTo(-1 / 4.2, 5);
    });
  });

  describe('Finite Differences and Catastrophic Cancellation', () => {
    it('demonstrates O(h^2) superior precision of central difference over forward difference O(h)', () => {
      const fd = computeFiniteDifferences('parabola', 1.0, 0.1);
      expect(fd.analyticSlope).toBeCloseTo(2.0, 6);
      expect(fd.forwardSlope).toBeCloseTo(2.1, 6);
      expect(fd.forwardError).toBeCloseTo(0.1, 6);

      // Central difference for x^2 has zero truncation error
      expect(fd.centralSlope).toBeCloseTo(2.0, 6);
      expect(fd.centralError).toBeLessThan(1e-12);
      expect(fd.isCatastrophicCancellation).toBe(false);
    });

    it('flags catastrophic cancellation warning when h < 1e-14', () => {
      const fd = computeFiniteDifferences('parabola', 1.0, 1e-15);
      expect(fd.isCatastrophicCancellation).toBe(true);
      expect(fd.explanationTr).toContain('catastrophic cancellation');
    });
  });

  describe('Curve Sampling', () => {
    it('generates non-empty valid curve samples without NaN', () => {
      const samples = sampleRatesCurvePoints('free-fall', 0.0, 4.0, 50);
      expect(samples.length).toBe(50);
      expect(samples[0]?.x).toBe(0.0);
      expect(samples[0]?.y).toBe(0.0);
      expect(samples[49]?.x).toBeCloseTo(4.0, 6);
      expect(samples[49]?.y).toBeCloseTo(4.9 * 16, 6);
    });
  });
});
