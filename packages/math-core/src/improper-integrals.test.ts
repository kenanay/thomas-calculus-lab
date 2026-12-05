import { describe, it, expect } from 'vitest';
import {
  IMPROPER_INTEGRAL_MODELS,
  evaluateImproperState,
  generateCutoffSweep,
  generateImproperVisualGeometry,
  calculateImproperIntegralsState
} from './improper-integrals';

describe('Thomas 8.8 Improper Integrals Math Core', () => {
  it('Model 1: Type I p-integral converges for p > 1 and diverges for p <= 1', () => {
    const model = IMPROPER_INTEGRAL_MODELS['type-1-p-integral'];
    expect(model.type).toBe('type-1');

    // p = 2.0 (Golden case: Gabriel's Horn volume factor)
    const resP2 = evaluateImproperState('type-1-p-integral', 2.0, 10.0);
    expect(resP2.converges).toBe(true);
    expect(resP2.limitValue).toBe(1.0);
    expect(resP2.cutoffIntegral).toBeCloseTo(0.9, 5); // 1 - 1/10 = 0.9
    expect(resP2.residual).toBeCloseTo(0.1, 5);

    // High R test
    const resP2High = evaluateImproperState('type-1-p-integral', 2.0, 1000.0);
    expect(resP2High.cutoffIntegral).toBeCloseTo(0.999, 3);

    // p = 1.0 (Harmonic divergence: Gabriel's Horn surface factor)
    const resP1 = evaluateImproperState('type-1-p-integral', 1.0, 10.0);
    expect(resP1.converges).toBe(false);
    expect(resP1.limitValue).toBeNull();
    expect(resP1.cutoffIntegral).toBeCloseTo(Math.log(10.0), 5);

    // p = 0.5 (Divergent)
    const resP05 = evaluateImproperState('type-1-p-integral', 0.5, 16.0);
    expect(resP05.converges).toBe(false);
    expect(resP05.limitValue).toBeNull();
    expect(resP05.cutoffIntegral).toBeGreaterThan(5.0);

    // p = 3.0 (Convergent to 1/(3-1) = 0.5)
    const resP3 = evaluateImproperState('type-1-p-integral', 3.0, 20.0);
    expect(resP3.converges).toBe(true);
    expect(resP3.limitValue).toBe(0.5);
  });

  it('Model 2: Type II singularity at x = 0 converges for p < 1 and diverges for p >= 1', () => {
    const model = IMPROPER_INTEGRAL_MODELS['type-2-singularity'];
    expect(model.type).toBe('type-2');

    // p = 0.5 (Golden case: 1/sqrt(x) on [0, 1])
    const resP05 = evaluateImproperState('type-2-singularity', 0.5, 0.01);
    expect(resP05.converges).toBe(true);
    expect(resP05.limitValue).toBe(2.0);
    expect(resP05.cutoffIntegral).toBeCloseTo(1.8, 5); // 2*(1 - 0.1) = 1.8
    expect(resP05.residual).toBeCloseTo(0.2, 5);

    // Very small epsilon test
    const resP05Tiny = evaluateImproperState('type-2-singularity', 0.5, 0.0001);
    expect(resP05Tiny.cutoffIntegral).toBeCloseTo(1.98, 2);

    // p = 1.0 (1/x on (0, 1] diverges)
    const resP1 = evaluateImproperState('type-2-singularity', 1.0, 0.01);
    expect(resP1.converges).toBe(false);
    expect(resP1.limitValue).toBeNull();
    expect(resP1.cutoffIntegral).toBeCloseTo(-Math.log(0.01), 5);

    // p = 1.5 (1/x^(3/2) diverges)
    const resP15 = evaluateImproperState('type-2-singularity', 1.5, 0.01);
    expect(resP15.converges).toBe(false);
    expect(resP15.limitValue).toBeNull();
  });

  it('Model 3: Exponential tail e^(-x) converges to 1/lambda', () => {
    const res = evaluateImproperState('exponential-gaussian-tails', 1.0, 5.0);
    expect(res.converges).toBe(true);
    expect(res.limitValue).toBe(1.0);
    expect(res.cutoffIntegral).toBeCloseTo(1.0 - Math.exp(-5.0), 5); // ~ 0.99326
    expect(res.residual).toBeLessThan(0.01);

    // lambda = 2.0 => limit = 0.5
    const res2 = evaluateImproperState('exponential-gaussian-tails', 2.0, 5.0);
    expect(res2.converges).toBe(true);
    expect(res2.limitValue).toBe(0.5);
  });

  it('Model 4: Direct comparison test shows bounded convergence under 1/x^2', () => {
    const res = evaluateImproperState('comparison-test', 2.0, 20.0);
    expect(res.converges).toBe(true);
    // Because 1/(x^2 + sin^2 x) <= 1/x^2, cutoffIntegral < 1.0
    expect(res.cutoffIntegral).toBeGreaterThan(0.7);
    expect(res.cutoffIntegral).toBeLessThan(1.0);
  });

  it('generates sweep data across progressive cutoffs', () => {
    const sweep = generateCutoffSweep('type-1-p-integral', 2.0);
    expect(sweep.length).toBeGreaterThan(4);

    // Verify monotonic increase
    for (let i = 1; i < sweep.length; i++) {
      const prev = sweep[i - 1]!;
      const curr = sweep[i]!;
      expect(curr.integralValue).toBeGreaterThan(prev.integralValue);
      expect(curr.cutoff).toBeGreaterThan(prev.cutoff);
    }
  });

  it('generates valid visual geometry with curve points and shaded fill polygon', () => {
    const geom = generateImproperVisualGeometry('type-1-p-integral', 2.0, 10.0);
    expect(geom.curvePoints.length).toBeGreaterThan(100);
    expect(geom.fillPath.startsWith('M')).toBe(true);
    expect(geom.fillPath.endsWith('Z')).toBe(true);
    expect(geom.maxY).toBeGreaterThan(geom.minY);
  });

  it('calculates full reactive state for UI studio', () => {
    const state = calculateImproperIntegralsState('type-1-p-integral', 2.0, 10.0);
    expect(state.modelId).toBe('type-1-p-integral');
    expect(state.evalResult.converges).toBe(true);
    expect(state.evalResult.limitValue).toBe(1.0);
    expect(state.sweep.length).toBeGreaterThan(0);
  });
});
