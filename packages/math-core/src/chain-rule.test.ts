import { describe, expect, it } from 'vitest';
import {
  CHAIN_RULE_MODELS,
  evaluateChainRule,
  sampleChainCurves,
  simulateChainPerturbation,
} from './chain-rule';

describe('chain-rule math core', () => {
  describe('polynomial-power model (Thomas Ex. 2)', () => {
    it('evaluates golden case at x = 1.0 accurately', () => {
      const res = evaluateChainRule('polynomial-power', 1.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.u).toBe(4); // 3(1)^2 + 1
      expect(res.value.dudx).toBe(6); // 6(1)
      expect(res.value.y).toBe(64); // 4^3
      expect(res.value.dydu).toBe(48); // 3(4)^2
      expect(res.value.dydx).toBe(288); // 48 * 6 = 288
      expect(res.value.tangentLine.slope).toBe(288);
      expect(res.value.tangentLine.intercept).toBe(64 - 288 * 1); // -224
    });

    it('evaluates at x = 0', () => {
      const res = evaluateChainRule('polynomial-power', 0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.u).toBe(1);
      expect(res.value.dudx).toBe(0);
      expect(res.value.y).toBe(1);
      expect(res.value.dydu).toBe(3);
      expect(res.value.dydx).toBe(0);
    });
  });

  describe('trig-composite model', () => {
    it('evaluates at x = 0.5', () => {
      const res = evaluateChainRule('trig-composite', 0.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.u).toBe(0); // 2(0.5) - 1
      expect(res.value.dudx).toBe(2);
      expect(res.value.y).toBe(0); // sin(0)
      expect(res.value.dydu).toBe(1); // cos(0)
      expect(res.value.dydx).toBe(2);
    });
  });

  describe('gaussian-bell model', () => {
    it('evaluates at x = 1.0', () => {
      const res = evaluateChainRule('gaussian-bell', 1.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.u).toBe(-1);
      expect(res.value.dudx).toBe(-2);
      expect(res.value.y).toBeCloseTo(Math.exp(-1), 6);
      expect(res.value.dydu).toBeCloseTo(Math.exp(-1), 6);
      expect(res.value.dydx).toBeCloseTo(-2 * Math.exp(-1), 6);
    });

    it('has zero derivative at peak x = 0', () => {
      const res = evaluateChainRule('gaussian-bell', 0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.y).toBe(1);
      expect(res.value.dydx).toBe(0);
    });
  });

  describe('nested-harmonic model', () => {
    it('evaluates at x = pi/4', () => {
      const x = Math.PI / 4;
      const res = evaluateChainRule('nested-harmonic', x);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.u).toBeCloseTo(Math.SQRT1_2, 6);
      expect(res.value.dudx).toBeCloseTo(-Math.SQRT1_2, 6);
      expect(res.value.y).toBeCloseTo(0.5, 6);
      expect(res.value.dydu).toBeCloseTo(2 * Math.SQRT1_2, 6);
      // dydx = -sin(2 * pi/4) = -sin(pi/2) = -1
      expect(res.value.dydx).toBeCloseTo(-1.0, 6);
    });
  });

  describe('three-stage model', () => {
    it('evaluates three consecutive gear derivatives at x = 1.0', () => {
      const res = evaluateChainRule('three-stage', 1.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.threeStage).toBeDefined();
      const st = res.value.threeStage!;
      expect(st.v).toBe(2); // 2(1)
      expect(st.dvdx).toBe(2);
      expect(st.u).toBe(5); // 2^2 + 1
      expect(st.dudv).toBe(4); // 2v = 4
      expect(st.y).toBeCloseTo(Math.sqrt(5), 6);
      expect(st.dydu).toBeCloseTo(1 / (2 * Math.sqrt(5)), 6);
      // dydx = 4 / sqrt(5)
      expect(res.value.dydx).toBeCloseTo(4 / Math.sqrt(5), 6);
    });
  });

  describe('simulateChainPerturbation', () => {
    it('approximates analytical derivative within small tolerance for dx = 0.0001', () => {
      const res = simulateChainPerturbation('polynomial-power', 1.0, 0.0001);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.ratioDeltaYOverDeltaX).toBeCloseTo(288, 0);
      expect(res.value.ratioDeltaUOverDeltaX).toBeCloseTo(6, 1);
      expect(res.value.ratioDeltaYOverDeltaU).toBeCloseTo(48, 0);
      expect(res.value.productOfRatios).toBeCloseTo(res.value.ratioDeltaYOverDeltaX, 4);
    });

    it('rejects non-finite inputs or tiny zero dx', () => {
      const res = simulateChainPerturbation('polynomial-power', 1.0, 0);
      expect(res.ok).toBe(false);
    });
  });

  describe('sampleChainCurves', () => {
    it('returns point arrays matching requested count', () => {
      const curves = sampleChainCurves('gaussian-bell', -2, 2, 50);
      expect(curves.compositePoints.length).toBe(50);
      expect(curves.derivativePoints.length).toBe(50);
      expect(curves.innerPoints.length).toBe(50);
      expect(curves.outerPoints.length).toBeGreaterThan(0);
    });
  });

  describe('metadata check', () => {
    it('provides metadata for all 5 models', () => {
      const ids = Object.keys(CHAIN_RULE_MODELS);
      expect(ids).toHaveLength(5);
      expect(ids).toContain('polynomial-power');
      expect(ids).toContain('trig-composite');
      expect(ids).toContain('gaussian-bell');
      expect(ids).toContain('nested-harmonic');
      expect(ids).toContain('three-stage');
    });
  });
});
