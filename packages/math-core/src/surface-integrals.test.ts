import {describe, expect, it} from 'vitest';
import {
  evaluateSurfaceIntegrals,
  getSurfIntModels
} from './surface-integrals';

describe('VCA-006 · Thomas §16.6 Surface Integrals', () => {
  it('exposes 4 canonical surface integral models', () => {
    const models = getSurfIntModels();
    expect(models).toHaveLength(4);
  });

  it('computes cone scalar mass integral and vertical flux accurately', () => {
    const out = evaluateSurfaceIntegrals({
      modelId: 'thomas-ex1-cone-scalar',
      scaleA: 1,
      gridN: 12,
      orientation: 'outward',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(out.exactScalar).toBeCloseTo((2 * Math.PI * Math.SQRT2) / 3, 10);
    expect(out.exactFlux).toBeCloseTo((2 * Math.PI) / 3, 10);
    expect(out.scalarAbsError).toBeLessThan(0.02);
    expect(out.fluxAbsError).toBeLessThan(0.02);
    expect(out.cellCount).toBe(144);
  });

  it('flips flux sign under inward orientation while keeping scalar surface integral invariant', () => {
    const outward = evaluateSurfaceIntegrals({
      modelId: 'thomas-ex2-paraboloid-flux',
      scaleA: 1,
      gridN: 12,
      orientation: 'outward',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });
    const inward = evaluateSurfaceIntegrals({
      modelId: 'thomas-ex2-paraboloid-flux',
      scaleA: 1,
      gridN: 12,
      orientation: 'inward',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(outward.exactFlux).toBeCloseTo(1.5 * Math.PI, 10);
    expect(inward.exactFlux).toBeCloseTo(-outward.exactFlux, 10);
    expect(inward.numericalFlux).toBeCloseTo(-outward.numericalFlux, 10);
    expect(inward.exactScalar).toBeCloseTo(outward.exactScalar, 10);
    expect(inward.numericalScalar).toBeCloseTo(outward.numericalScalar, 10);
    expect(inward.probe.localNormalFlux).toBeCloseTo(
      -outward.probe.localNormalFlux,
      10
    );
  });

  it('computes hemisphere radial flux 2*pi*a^3 and height scalar integral pi*a^3 with monotone convergence', () => {
    const res = evaluateSurfaceIntegrals({
      modelId: 'thomas-ex3-hemisphere-radial',
      scaleA: 1,
      gridN: 12,
      orientation: 'outward',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(res.exactScalar).toBeCloseTo(Math.PI, 10);
    expect(res.exactFlux).toBeCloseTo(2 * Math.PI, 10);
    expect(res.fluxAbsError).toBeLessThan(0.02);
    expect(res.convergenceRows[3]!.fluxErr).toBeLessThan(
      res.convergenceRows[0]!.fluxErr
    );
  });

  it('computes AI CFD cylinder control-surface flux 8*pi*a^3 with zero tangential swirl contribution', () => {
    const res = evaluateSurfaceIntegrals({
      modelId: 'ai-cfd-cylinder-flux',
      scaleA: 1,
      gridN: 12,
      orientation: 'outward',
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(res.exactScalar).toBeCloseTo(8 * Math.PI, 10);
    expect(res.exactFlux).toBeCloseTo(8 * Math.PI, 10);
    // Linear integrand in u is exact for midpoint quadrature
    expect(res.scalarAbsError).toBeLessThan(1e-9);
    expect(res.fluxAbsError).toBeLessThan(1e-9);
  });
});
