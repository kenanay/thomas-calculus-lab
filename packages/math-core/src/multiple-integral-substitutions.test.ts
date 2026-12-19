import {describe, expect, it} from 'vitest';
import {
  evaluateMultipleIntegralSubstitution,
  getMultiSubModels
} from './multiple-integral-substitutions';

describe('MLI-008 · Thomas §15.8 Substitutions in Multiple Integrals', () => {
  it('exposes 4 canonical models with positive UV domain areas', () => {
    const models = getMultiSubModels();
    expect(models).toHaveLength(4);
    for (const m of models) {
      expect(m.uMax).toBeGreaterThan(m.uMin);
      expect(m.vMax).toBeGreaterThan(m.vMin);
    }
  });

  it('evaluates Thomas Ex. 2 linear parallelogram with invariant Jacobian |J|=2 and exact integral 2', () => {
    const res1 = evaluateMultipleIntegralSubstitution({
      modelId: 'thomas-ex1-linear-parallelogram',
      warpK: 1,
      gridN: 10,
      probeUFrac: 0.5,
      probeVFrac: 0.5
    });
    const res2 = evaluateMultipleIntegralSubstitution({
      modelId: 'thomas-ex1-linear-parallelogram',
      warpK: 1.75,
      gridN: 10,
      probeUFrac: 0.5,
      probeVFrac: 0.5
    });

    expect(res1.exactIntegral).toBeCloseTo(2, 10);
    expect(res1.withJacobianSum).toBeCloseTo(2, 10);
    expect(res1.omitJacobianSum).toBeCloseTo(1, 10);
    expect(res1.probe.absJ).toBeCloseTo(2, 10);
    // Horizontal shear preserves area and Jacobian
    expect(res2.probe.absJ).toBeCloseTo(2, 10);
    expect(res2.mappedRegionArea).toBeCloseTo(4, 10);
  });

  it('evaluates parabolic curvilinear warp with spatially varying |J|=4k^2(u^2+v^2) and O(1/n^2) convergence', () => {
    const res = evaluateMultipleIntegralSubstitution({
      modelId: 'thomas-ex2-parabolic-warp',
      warpK: 1,
      gridN: 10,
      probeUFrac: 0.5,
      probeVFrac: 0.5
    });

    expect(res.exactIntegral).toBeCloseTo(8 / 3, 10);
    expect(res.withJacobianSum).toBeCloseTo(2.66, 6);
    expect(res.probe.absJ).toBeCloseTo(2, 10);
    expect(res.omitJacobianSum).toBeCloseTo(1, 10);
    expect(res.convergenceRows[3]!.withJacobianErr).toBeLessThan(
      res.convergenceRows[0]!.withJacobianErr
    );
  });

  it('evaluates elliptic polar substitution with |J|=3ku and exact 3*pi*k/2', () => {
    const res = evaluateMultipleIntegralSubstitution({
      modelId: 'thomas-ex3-elliptic-polar',
      warpK: 1,
      gridN: 12,
      probeUFrac: 0.5,
      probeVFrac: 0.25
    });

    expect(res.exactIntegral).toBeCloseTo(1.5 * Math.PI, 10);
    expect(res.withJacobianAbsError).toBeLessThan(0.02);
    expect(res.probe.absJ).toBeCloseTo(1.5, 10);
    expect(res.mappedRegionArea).toBeCloseTo(3 * Math.PI, 10);
  });

  it('evaluates AI RealNVP Normalizing Flow with lower-triangular |J|=e^(ku) and exposes omit-Jacobian error', () => {
    const res = evaluateMultipleIntegralSubstitution({
      modelId: 'ai-normalizing-flow-change-of-variables',
      warpK: 1,
      gridN: 10,
      probeUFrac: 0.5,
      probeVFrac: 0.5
    });

    const expected = (Math.E - 1) / 2 + 1 / 6;
    expect(res.exactIntegral).toBeCloseTo(expected, 10);
    expect(res.withJacobianAbsError).toBeLessThan(0.002);
    expect(res.probe.xv).toBe(0);
    expect(res.probe.absJ).toBeCloseTo(Math.exp(0.5), 10);
    expect(res.omitJacobianAbsError).toBeGreaterThan(0.4);
  });
});
