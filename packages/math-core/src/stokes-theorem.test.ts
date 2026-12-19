import {describe, expect, it} from 'vitest';
import {evaluateStokesTheorem, getStokesModels} from './stokes-theorem';

describe('VCA-007 · Thomas §16.7 Stokes’ Theorem', () => {
  it('exposes 4 canonical Stokes models', () => {
    expect(getStokesModels()).toHaveLength(4);
  });

  it('verifies hemisphere boundary circulation equals surface curl flux (2*pi*a^2)', () => {
    const res = evaluateStokesTheorem({
      modelId: 'thomas-ex1-hemisphere-swirl',
      scaleA: 1,
      gridN: 12,
      orientation: 'ccw-up',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(res.exactValue).toBeCloseTo(2 * Math.PI, 10);
    expect(res.boundaryAbsError).toBeLessThan(1e-9);
    expect(res.surfaceAbsError).toBeLessThan(0.03);
    expect(res.stokesGap).toBeLessThan(0.03);
  });

  it('verifies paraboloid cap 3D curl flux equals boundary circulation (3*pi*a^4/2) and flips sign under cw-down', () => {
    const up = evaluateStokesTheorem({
      modelId: 'thomas-ex2-paraboloid-cap',
      scaleA: 1,
      gridN: 12,
      orientation: 'ccw-up',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });
    const down = evaluateStokesTheorem({
      modelId: 'thomas-ex2-paraboloid-cap',
      scaleA: 1,
      gridN: 12,
      orientation: 'cw-down',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(up.exactValue).toBeCloseTo(1.5 * Math.PI, 10);
    expect(up.boundaryAbsError).toBeLessThan(1e-9);
    expect(up.surfaceAbsError).toBeLessThan(0.04);
    expect(down.exactValue).toBeCloseTo(-up.exactValue, 10);
    expect(down.boundaryCirculation).toBeCloseTo(-up.boundaryCirculation, 10);
    expect(down.surfaceCurlFlux).toBeCloseTo(-up.surfaceCurlFlux, 10);
  });

  it('verifies tilted plane elliptical boundary circulation equals constant-curl flux (5*pi*a^2)', () => {
    const res = evaluateStokesTheorem({
      modelId: 'thomas-ex3-tilted-plane-disk',
      scaleA: 1,
      gridN: 12,
      orientation: 'ccw-up',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(res.exactValue).toBeCloseTo(5 * Math.PI, 10);
    expect(res.boundaryAbsError).toBeLessThan(1e-9);
    expect(res.surfaceAbsError).toBeLessThan(1e-9);
    expect(res.stokesGap).toBeLessThan(1e-9);
  });

  it('verifies AI 3D vortex coil dome curl flux equals loop circulation (3*pi*a^2) with monotone convergence', () => {
    const res = evaluateStokesTheorem({
      modelId: 'ai-3d-vortex-coil',
      scaleA: 1,
      gridN: 12,
      orientation: 'ccw-up',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(res.exactValue).toBeCloseTo(3 * Math.PI, 10);
    expect(res.boundaryAbsError).toBeLessThan(1e-9);
    expect(res.surfaceAbsError).toBeLessThan(0.02);
    expect(res.convergenceRows[3]!.surfaceErr).toBeLessThan(
      res.convergenceRows[0]!.surfaceErr
    );
  });
});
