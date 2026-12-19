import {describe, expect, it} from 'vitest';
import {evaluateLineIntegral, getLineIntModels} from './line-integrals';

describe('VCA-001 · Thomas §16.1 Line Integrals', () => {
  it('exposes 4 canonical models with positive exact integrals and arc lengths', () => {
    const models = getLineIntModels();
    expect(models).toHaveLength(4);
    for (const m of models) {
      expect(m.exactIntegral).toBeGreaterThan(0);
      expect(m.exactArcLength).toBeGreaterThan(0);
    }
  });

  it('evaluates quarter-circle curtain 2pi + 16/3 and proves reparametrization invariance under speed bias c', () => {
    const uniform = evaluateLineIntegral({
      modelId: 'thomas-ex1-quarter-circle-curtain',
      segments: 32,
      speedBiasC: 0,
      probeU: 0.5
    });
    const warped = evaluateLineIntegral({
      modelId: 'thomas-ex1-quarter-circle-curtain',
      segments: 32,
      speedBiasC: 0.6,
      probeU: 0.5
    });

    const exact = 2 * Math.PI + 16 / 3;
    expect(uniform.exactIntegral).toBeCloseTo(exact, 10);
    expect(uniform.withDsAbsError).toBeLessThan(0.005);
    // Reparametrization invariance: true line integral stays accurate despite speed distortion
    expect(warped.withDsAbsError).toBeLessThan(0.01);
    expect(Math.abs(warped.withDsSum - uniform.withDsSum)).toBeLessThan(0.01);
    // Omitting ||r'|| yields a massive ~50% error
    expect(uniform.omitDsAbsError).toBeGreaterThan(5);
  });

  it('evaluates parabolic wire mass (5*sqrt(5)-1)/12 with non-constant speed sqrt(1+4t^2)', () => {
    const res = evaluateLineIntegral({
      modelId: 'thomas-ex2-parabolic-wire-mass',
      segments: 20,
      speedBiasC: 0,
      probeU: 0.5
    });

    expect(res.exactIntegral).toBeCloseTo((5 * Math.sqrt(5) - 1) / 12, 10);
    expect(res.withDsAbsError).toBeLessThan(0.002);
    expect(res.omitDsSum).toBeCloseTo(0.5, 6);
    expect(res.convergenceRows[3]!.withDsErr).toBeLessThan(
      res.convergenceRows[0]!.withDsErr
    );
  });

  it('evaluates 3D circular helix wire mass 2*pi*sqrt(2)*(1+pi)', () => {
    const res = evaluateLineIntegral({
      modelId: 'thomas-ex3-helix-3d-wire',
      segments: 20,
      speedBiasC: 0,
      probeU: 0.5
    });

    const exact = 2 * Math.PI * Math.SQRT2 * (1 + Math.PI);
    expect(res.exactIntegral).toBeCloseTo(exact, 10);
    expect(res.withDsAbsError).toBeLessThan(1e-9);
    expect(res.approxArcLength).toBeCloseTo(2 * Math.PI * Math.SQRT2, 8);
  });

  it('evaluates AI spatial path cost 3*pi + 4 over semicircular avoidance arc', () => {
    const res = evaluateLineIntegral({
      modelId: 'ai-spatial-path-cost-robot',
      segments: 20,
      speedBiasC: 0,
      probeU: 0.5
    });

    expect(res.exactIntegral).toBeCloseTo(3 * Math.PI + 4, 10);
    expect(res.withDsAbsError).toBeLessThan(0.005);
    expect(res.omitDsAbsError).toBeGreaterThan(6);
  });
});
