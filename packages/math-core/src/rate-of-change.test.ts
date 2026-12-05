import { describe, expect, it } from 'vitest';
import {
  computeRateOfChangeState,
  sampleRateOfChangeCurves,
  RATE_OF_CHANGE_MODELS,
} from './rate-of-change';

describe('rate-of-change math engine (Thomas 3.4)', () => {
  describe('Cubic Motion Model: s(t) = t^3 - 6t^2 + 9t', () => {
    it('computes initial state at t=0 correctly', () => {
      const state = computeRateOfChangeState('cubic-motion', 0);
      expect(state.s).toBe(0);
      expect(state.v).toBe(9);
      expect(state.speed).toBe(9);
      expect(state.a).toBe(-12);
      expect(state.j).toBe(6);
      expect(state.direction).toBe('forward');
      expect(state.motionState).toBe('slowing-down'); // v > 0, a < 0
      expect(state.isTurningPoint).toBe(false);
    });

    it('identifies first turning point at t=1 (v=0)', () => {
      const state = computeRateOfChangeState('cubic-motion', 1);
      expect(state.s).toBe(4);
      expect(state.v).toBe(0);
      expect(state.speed).toBe(0);
      expect(state.a).toBe(-6);
      expect(state.direction).toBe('stationary');
      expect(state.motionState).toBe('rest');
      expect(state.isTurningPoint).toBe(true);
    });

    it('identifies inflection point at t=2 where a=0', () => {
      const state = computeRateOfChangeState('cubic-motion', 2);
      expect(state.s).toBe(2);
      expect(state.v).toBe(-3);
      expect(state.speed).toBe(3);
      expect(state.a).toBe(0);
      expect(state.direction).toBe('backward');
      expect(state.motionState).toBe('constant-speed');
      expect(state.isTurningPoint).toBe(false);
    });

    it('identifies second turning point at t=3 (v=0)', () => {
      const state = computeRateOfChangeState('cubic-motion', 3);
      expect(state.s).toBe(0);
      expect(state.v).toBe(0);
      expect(state.speed).toBe(0);
      expect(state.a).toBe(6);
      expect(state.direction).toBe('stationary');
      expect(state.motionState).toBe('rest');
      expect(state.isTurningPoint).toBe(true);
    });

    it('verifies speeding up at t=4 where v > 0 and a > 0', () => {
      const state = computeRateOfChangeState('cubic-motion', 4);
      expect(state.s).toBe(4);
      expect(state.v).toBe(9);
      expect(state.speed).toBe(9);
      expect(state.a).toBe(12);
      expect(state.direction).toBe('forward');
      expect(state.motionState).toBe('speeding-up');
    });
  });

  describe('Vertical Projectile Model: s(t) = -4.9t^2 + 39.2t', () => {
    it('computes launch values at t=0', () => {
      const state = computeRateOfChangeState('vertical-projectile', 0);
      expect(state.s).toBe(0);
      expect(state.v).toBe(39.2);
      expect(state.a).toBe(-9.8);
      expect(state.direction).toBe('forward');
      expect(state.motionState).toBe('slowing-down');
    });

    it('identifies peak height at t=4s (v=0)', () => {
      const state = computeRateOfChangeState('vertical-projectile', 4);
      expect(state.s).toBeCloseTo(78.4, 5);
      expect(state.v).toBeCloseTo(0, 5);
      expect(state.a).toBe(-9.8);
      expect(state.direction).toBe('stationary');
      expect(state.motionState).toBe('rest');
      expect(state.isTurningPoint).toBe(true);
    });

    it('identifies speeding up downwards at t=6s (v < 0 and a < 0)', () => {
      const state = computeRateOfChangeState('vertical-projectile', 6);
      expect(state.s).toBeCloseTo(58.8, 5);
      expect(state.v).toBeCloseTo(-19.6, 5);
      expect(state.a).toBe(-9.8);
      expect(state.direction).toBe('backward');
      expect(state.motionState).toBe('speeding-up'); // -19.6 * -9.8 > 0
    });
  });

  describe('Harmonic Oscillator Model: s(t) = 4 cos(t)', () => {
    it('verifies a(t) = -s(t) relationship', () => {
      const state = computeRateOfChangeState('harmonic-oscillator', 1.0);
      expect(state.a).toBeCloseTo(-state.s, 6);
    });

    it('identifies maximum displacement and zero velocity at t=0', () => {
      const state = computeRateOfChangeState('harmonic-oscillator', 0);
      expect(state.s).toBe(4);
      expect(state.v).toBe(0);
      expect(state.a).toBe(-4);
      expect(state.motionState).toBe('rest');
    });

    it('identifies zero displacement and maximum speed at t = π/2', () => {
      const state = computeRateOfChangeState('harmonic-oscillator', Math.PI / 2);
      expect(state.s).toBeCloseTo(0, 5);
      expect(state.v).toBeCloseTo(-4, 5);
      expect(state.speed).toBeCloseTo(4, 5);
      expect(state.a).toBeCloseTo(0, 5);
    });
  });

  describe('Curve sampling', () => {
    it('samples smooth curve points with correct bounds and density', () => {
      const points = sampleRateOfChangeCurves('cubic-motion', 50);
      expect(points.length).toBe(51);
      expect(points[0]?.t).toBe(0);
      expect(points[points.length - 1]?.t).toBe(5);

      // Verify points are strictly monotonic in t
      for (let i = 1; i < points.length; i++) {
        expect(points[i]!.t).toBeGreaterThan(points[i - 1]!.t);
      }
    });

    it('provides metadata for all catalog models', () => {
      expect(RATE_OF_CHANGE_MODELS['cubic-motion'].defaultT).toBe(2.0);
      expect(RATE_OF_CHANGE_MODELS['vertical-projectile'].defaultT).toBe(2.0);
      expect(RATE_OF_CHANGE_MODELS['harmonic-oscillator'].tUnit).toBe('s');
    });
  });
});
