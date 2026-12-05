import { describe, expect, it } from 'vitest';
import {
  evaluateInverseTrig,
  evaluateRobotPoseJacobian,
  generateInverseTrigCurvePoints,
  INVERSE_TRIG_MODELS,
} from './inverse-trig-derivatives';

describe('Inverse Trigonometric Functions Math Engine (Thomas 3.9)', () => {
  describe('Model Catalog & Metadata', () => {
    it('defines 5 inverse trig models with complete mathematical metadata', () => {
      const keys = Object.keys(INVERSE_TRIG_MODELS);
      expect(keys).toEqual([
        'arcsin',
        'arccos',
        'arctan',
        'arcsec',
        'arctan-composite',
      ]);

      for (const key of keys) {
        const meta = INVERSE_TRIG_MODELS[key as keyof typeof INVERSE_TRIG_MODELS];
        expect(meta.id).toBe(key);
        expect(meta.nameTr).toBeTruthy();
        expect(meta.nameEn).toBeTruthy();
        expect(meta.fLatex).toBeTruthy();
        expect(meta.derivativeLatex).toBeTruthy();
      }
    });
  });

  describe('Inverse Sine (arcsin)', () => {
    it('evaluates x = 0.5: y = pi/6 rad, derivative dy/dx = 2/sqrt(3)', () => {
      const res = evaluateInverseTrig('arcsin', 0.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.y).toBeCloseTo(Math.PI / 6, 6);
      expect(res.value.derivative).toBeCloseTo(2 / Math.sqrt(3), 6);
      expect(res.value.triangle.opposite).toBeCloseTo(0.5, 6);
      expect(res.value.triangle.adjacent).toBeCloseTo(Math.sqrt(0.75), 6);
      expect(res.value.tangent.isVertical).toBe(false);
    });

    it('evaluates x = 0: y = 0, derivative = 1.0', () => {
      const res = evaluateInverseTrig('arcsin', 0.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.y).toBe(0);
      expect(res.value.derivative).toBe(1.0);
    });

    it('detects boundary vertical tangent at x = 1.0', () => {
      const res = evaluateInverseTrig('arcsin', 1.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.y).toBeCloseTo(Math.PI / 2, 6);
      expect(res.value.derivative).toBe(Infinity);
      expect(res.value.tangent.isVertical).toBe(true);
    });

    it('rejects x outside [-1, 1] with DOMAIN issue', () => {
      const res = evaluateInverseTrig('arcsin', 1.5);
      expect(res.ok).toBe(false);
      if (res.ok) return;
      expect(res.issues[0]?.code).toBe('DOMAIN');
    });
  });

  describe('Inverse Cosine (arccos)', () => {
    it('evaluates x = 0.5: y = pi/3 rad, derivative dy/dx = -2/sqrt(3)', () => {
      const res = evaluateInverseTrig('arccos', 0.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.y).toBeCloseTo(Math.PI / 3, 6);
      expect(res.value.derivative).toBeCloseTo(-2 / Math.sqrt(3), 6);
    });

    it('verifies arcsin(x) + arccos(x) = pi/2 and derivative sum is 0', () => {
      const resSin = evaluateInverseTrig('arcsin', 0.4);
      const resCos = evaluateInverseTrig('arccos', 0.4);
      expect(resSin.ok && resCos.ok).toBe(true);
      if (!resSin.ok || !resCos.ok) return;

      expect(resSin.value.y + resCos.value.y).toBeCloseTo(Math.PI / 2, 6);
      expect(resSin.value.derivative + resCos.value.derivative).toBeCloseTo(0, 6);
    });
  });

  describe('Inverse Tangent (arctan)', () => {
    it('evaluates golden point x = 1.0: y = pi/4 rad, derivative dy/dx = 0.5', () => {
      const res = evaluateInverseTrig('arctan', 1.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.y).toBeCloseTo(Math.PI / 4, 6);
      expect(res.value.derivative).toBe(0.5);
      expect(res.value.triangle.hypotenuse).toBeCloseTo(Math.sqrt(2), 6);
    });

    it('evaluates smoothly for negative and large x values', () => {
      const resNeg = evaluateInverseTrig('arctan', -1.0);
      expect(resNeg.ok).toBe(true);
      if (!resNeg.ok) return;
      expect(resNeg.value.y).toBeCloseTo(-Math.PI / 4, 6);
      expect(resNeg.value.derivative).toBe(0.5);

      const resLarge = evaluateInverseTrig('arctan', 10.0);
      expect(resLarge.ok).toBe(true);
      if (!resLarge.ok) return;
      expect(resLarge.value.derivative).toBeCloseTo(1 / 101, 6);
    });
  });

  describe('Inverse Secant (arcsec)', () => {
    it('evaluates x = 2.0: y = pi/3 rad, derivative dy/dx = 1/(2*sqrt(3))', () => {
      const res = evaluateInverseTrig('arcsec', 2.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.y).toBeCloseTo(Math.PI / 3, 6);
      expect(res.value.derivative).toBeCloseTo(1 / (2 * Math.sqrt(3)), 6);
    });

    it('rejects domain |x| < 1 for arcsec', () => {
      const res = evaluateInverseTrig('arcsec', 0.5);
      expect(res.ok).toBe(false);
      if (res.ok) return;
      expect(res.issues[0]?.code).toBe('DOMAIN');
    });
  });

  describe('Composite Inverse Tangent: arctan(2x)', () => {
    it('evaluates x = 0.5: y = pi/4 rad, derivative dy/dx = 1.0', () => {
      const res = evaluateInverseTrig('arctan-composite', 0.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.y).toBeCloseTo(Math.PI / 4, 6);
      expect(res.value.derivative).toBe(1.0);
    });
  });

  describe('AI Bridge: Robot Heading Jacobian (atan2)', () => {
    it('calculates exact EKF angle Jacobian for offset (3, 4) with range 5', () => {
      const res = evaluateRobotPoseJacobian(3.0, 4.0);
      expect(res.distance).toBe(5.0);
      expect(res.headingRad).toBeCloseTo(Math.atan2(4.0, 3.0), 6);
      expect(res.gradWrtX).toBeCloseTo(-4.0 / 25.0, 6); // -0.16
      expect(res.gradWrtY).toBeCloseTo(3.0 / 25.0, 6);  // +0.12
    });

    it('handles singularity at origin (0, 0) safely', () => {
      const res = evaluateRobotPoseJacobian(0.0, 0.0);
      expect(res.distance).toBe(0.0);
      expect(res.headingRad).toBe(0.0);
      expect(res.gradWrtX).toBe(0.0);
      expect(res.gradWrtY).toBe(0.0);
    });
  });

  describe('Curve Samples', () => {
    it('generates non-empty finite point arrays for inverse trig plotting', () => {
      const pts = generateInverseTrigCurvePoints('arcsin', -0.99, 0.99, 40);
      expect(pts.length).toBeGreaterThan(10);
      expect(Number.isFinite(pts[0]!.y)).toBe(true);
    });
  });
});
