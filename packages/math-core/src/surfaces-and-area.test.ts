import {describe, expect, it} from 'vitest';
import {
  evaluateSurfacesAndArea,
  getSurfAreaModels
} from './surfaces-and-area';

describe('VCA-005 · Thomas §16.5 Surfaces and Area', () => {
  it('exposes 4 canonical parametric surface models', () => {
    const models = getSurfAreaModels();
    expect(models).toHaveLength(4);
  });

  it('computes cone surface area pi*sqrt(2)*a^2 accurately via parametric integral and triangle mesh', () => {
    const res = evaluateSurfacesAndArea({
      modelId: 'thomas-ex1-cone-frustum',
      scaleA: 1,
      gridN: 12,
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(res.exactArea).toBeCloseTo(Math.PI * Math.SQRT2, 10);
    expect(res.parametricArea).toBeCloseTo(Math.PI * Math.SQRT2, 10);
    expect(res.meshAbsError).toBeLessThan(0.25);
    expect(res.probe.normalMag).toBeCloseTo(0.5 * Math.SQRT2, 10);
  });

  it('computes hemisphere surface area 2*pi*a^2 with outward radial normal', () => {
    const res = evaluateSurfacesAndArea({
      modelId: 'thomas-ex2-hemisphere-sphere',
      scaleA: 1,
      gridN: 12,
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(res.exactArea).toBeCloseTo(2 * Math.PI, 10);
    expect(res.parametricAbsError).toBeLessThan(0.01);
    expect(res.meshAbsError).toBeLessThan(0.35);
    expect(res.probe.normalMag).toBeCloseTo(Math.sin(Math.PI / 4), 10);
  });

  it('computes paraboloid cap area pi*((1+4a^2)^(3/2)-1)/6 with O(1/n^2) mesh convergence', () => {
    const res = evaluateSurfacesAndArea({
      modelId: 'thomas-ex3-paraboloid-cap',
      scaleA: 1,
      gridN: 12,
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    const exact = (Math.PI / 6) * (Math.pow(5, 1.5) - 1);
    expect(res.exactArea).toBeCloseTo(exact, 10);
    expect(res.parametricAbsError).toBeLessThan(0.01);
    expect(res.convergenceRows[3]!.meshErr).toBeLessThan(
      res.convergenceRows[0]!.meshErr
    );
  });

  it('computes AI 3D torus mesh area 6*pi^2*a^2 with exact parametric midpoint accuracy', () => {
    const res = evaluateSurfacesAndArea({
      modelId: 'ai-torus-mesh-geometry',
      scaleA: 1,
      gridN: 12,
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(res.exactArea).toBeCloseTo(6 * Math.PI * Math.PI, 10);
    expect(res.parametricAbsError).toBeLessThan(1e-9);
    expect(res.convergenceRows[3]!.meshErr).toBeLessThan(
      res.convergenceRows[0]!.meshErr
    );
  });
});
