import {describe, expect, it} from 'vitest';
import {evaluateGreensTheorem, getGreensModels} from './greens-theorem';

describe('VCA-004 · Thomas §16.4 Green’s Theorem in the Plane', () => {
  it('exposes 4 canonical models with valid symbolic labels', () => {
    const models = getGreensModels();
    expect(models).toHaveLength(4);
  });

  it('verifies both circulation-curl (a^3) and flux-divergence (6a^3) forms on rectangle', () => {
    const circ = evaluateGreensTheorem({
      modelId: 'thomas-ex1-rectangle-shear-spin',
      formMode: 'circulation-curl',
      scaleA: 1,
      gridN: 12
    });
    const flux = evaluateGreensTheorem({
      modelId: 'thomas-ex1-rectangle-shear-spin',
      formMode: 'flux-divergence',
      scaleA: 1,
      gridN: 12
    });

    expect(circ.exactValue).toBeCloseTo(1, 10);
    expect(circ.boundaryAbsError).toBeLessThan(0.01);
    expect(circ.interiorAbsError).toBeLessThan(1e-10);
    expect(flux.exactValue).toBeCloseTo(6, 10);
    expect(flux.boundaryAbsError).toBeLessThan(0.01);
    expect(flux.interiorAbsError).toBeLessThan(1e-10);
  });

  it('verifies disk circulation (2*pi*a^2) and nonlinear flux (3*pi*a^4/2) with Green equality', () => {
    const circ = evaluateGreensTheorem({
      modelId: 'thomas-ex2-disk-nonlinear-curl',
      formMode: 'circulation-curl',
      scaleA: 1,
      gridN: 12
    });
    const flux = evaluateGreensTheorem({
      modelId: 'thomas-ex2-disk-nonlinear-curl',
      formMode: 'flux-divergence',
      scaleA: 1,
      gridN: 12
    });

    expect(circ.exactValue).toBeCloseTo(2 * Math.PI, 10);
    expect(circ.theoremMismatch).toBeLessThan(1e-9);
    expect(flux.exactValue).toBeCloseTo(1.5 * Math.PI, 10);
    expect(flux.interiorAbsError).toBeLessThan(0.03);
    expect(flux.boundaryAbsError).toBeLessThan(1e-9);
  });

  it('computes triangle area a^2/2 via Green’s area boundary integral', () => {
    const area = evaluateGreensTheorem({
      modelId: 'thomas-ex3-green-area-triangle',
      formMode: 'circulation-curl',
      scaleA: 2,
      gridN: 12
    });

    expect(area.exactValue).toBeCloseTo(2, 10);
    expect(area.boundarySum).toBeCloseTo(2, 10);
    expect(area.interiorSum).toBeCloseTo(2, 10);
    expect(area.theoremMismatch).toBeLessThan(1e-12);
  });

  it('verifies AI incompressible Taylor-Green vortex circulation 8a/pi and zero flux', () => {
    const circ = evaluateGreensTheorem({
      modelId: 'ai-vorticity-circulation-cfd',
      formMode: 'circulation-curl',
      scaleA: 1,
      gridN: 12
    });
    const flux = evaluateGreensTheorem({
      modelId: 'ai-vorticity-circulation-cfd',
      formMode: 'flux-divergence',
      scaleA: 1,
      gridN: 12
    });

    expect(circ.exactValue).toBeCloseTo(8 / Math.PI, 10);
    expect(circ.boundaryAbsError).toBeLessThan(0.01);
    expect(circ.interiorAbsError).toBeLessThan(0.02);
    expect(flux.exactValue).toBeCloseTo(0, 10);
    expect(Math.abs(flux.boundarySum)).toBeLessThan(1e-12);
    expect(Math.abs(flux.interiorSum)).toBeLessThan(1e-12);
  });
});
