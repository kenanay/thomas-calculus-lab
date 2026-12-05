import { describe, expect, it } from 'vitest';
import {
  evaluateImplicitFunction,
  IMPLICIT_MODELS,
  sampleImplicitCurve,
} from './implicit-differentiation';

describe('implicit-differentiation math core', () => {
  describe('circle model (Thomas Ex. 1)', () => {
    it('evaluates at (3, 4) with tangent slope -0.75 and normal slope 4/3', () => {
      const res = evaluateImplicitFunction('circle', 3, 4);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.residual).toBe(0);
      expect(res.value.isExactOrClose).toBe(true);
      expect(res.value.isVerticalTangent).toBe(false);
      expect(res.value.slope).toBeCloseTo(-0.75, 5);
      expect(res.value.normalSlope).toBeCloseTo(4 / 3, 5);
      expect(res.value.secondDerivative).toBeCloseTo(-25 / 64, 5);
      expect(res.value.tangentEquation).toContain('y = -0.750x + 6.250');
    });

    it('identifies vertical tangent at (5, 0)', () => {
      const res = evaluateImplicitFunction('circle', 5, 0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isVerticalTangent).toBe(true);
      expect(res.value.slope).toBeNull();
      expect(res.value.tangentEquation).toBe('x = 5.000');
      expect(res.value.normalEquation).toBe('y = 0.000');
    });
  });

  describe('folium-of-descartes model (Thomas Ex. 2)', () => {
    it('evaluates golden point (4, 2) with slope 1.25 and normal -0.80', () => {
      const res = evaluateImplicitFunction('folium-of-descartes', 4, 2);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.residual).toBe(0);
      expect(res.value.isExactOrClose).toBe(true);
      expect(res.value.slope).toBeCloseTo(1.25, 5);
      expect(res.value.normalSlope).toBeCloseTo(-0.8, 5);
      expect(res.value.tangentEquation).toBe('y = 1.250x - 3.000');
      expect(res.value.normalEquation).toBe('y = -0.800x + 5.200');
    });

    it('evaluates symmetric loop peak (4.5, 4.5) with slope -1.0', () => {
      const res = evaluateImplicitFunction('folium-of-descartes', 4.5, 4.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.residual).toBeCloseTo(0, 5);
      expect(res.value.slope).toBeCloseTo(-1.0, 5);
      expect(res.value.normalSlope).toBeCloseTo(1.0, 5);
    });
  });

  describe('ellipse model', () => {
    it('evaluates at (2, sqrt(3))', () => {
      const y = Math.sqrt(3);
      const res = evaluateImplicitFunction('ellipse', 2, y);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.residual).toBeCloseTo(0, 5);
      expect(res.value.slope).toBeCloseTo(-2 / (4 * Math.sqrt(3)), 5);
    });

    it('has horizontal tangent at (0, 2)', () => {
      const res = evaluateImplicitFunction('ellipse', 0, 2);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.slope).toBe(0);
      expect(res.value.normalSlope).toBeNull();
      expect(res.value.normalEquation).toBe('x = 0.000');
    });
  });

  describe('astroid model', () => {
    it('evaluates at (2*sqrt(2), 2*sqrt(2)) with slope -1.0', () => {
      const val = 2 * Math.SQRT2;
      const res = evaluateImplicitFunction('astroid', val, val);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.residual).toBeCloseTo(0, 5);
      expect(res.value.slope).toBeCloseTo(-1.0, 5);
    });
  });

  describe('hyperbola model', () => {
    it('evaluates at (5, 4) with slope 1.25', () => {
      const res = evaluateImplicitFunction('hyperbola', 5, 4);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.residual).toBe(0);
      expect(res.value.slope).toBeCloseTo(1.25, 5);
      expect(res.value.normalSlope).toBeCloseTo(-0.8, 5);
    });
  });

  describe('sampleImplicitCurve', () => {
    it('generates non-empty curve segments for all 5 models', () => {
      const models = Object.keys(IMPLICIT_MODELS) as (keyof typeof IMPLICIT_MODELS)[];
      for (const m of models) {
        const segs = sampleImplicitCurve(m);
        expect(segs.length).toBeGreaterThan(0);
        expect(segs[0]!.length).toBeGreaterThan(10);
      }
    });
  });

  describe('error handling', () => {
    it('rejects non-finite input coordinates', () => {
      const res = evaluateImplicitFunction('circle', Infinity, 4);
      expect(res.ok).toBe(false);
    });
  });
});
