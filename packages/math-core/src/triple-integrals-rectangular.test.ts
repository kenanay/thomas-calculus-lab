import {describe, expect, it} from 'vitest';
import {
  evaluateTripleIntegralRectangular,
  evaluateTripleRectSliceIntegral,
  getTripleRectModels
} from './triple-integrals-rectangular';

describe('triple-integrals-rectangular (Thomas 15.5)', () => {
  it('exposes 4 canonical 3D models and converges as voxel grid refines from 4^3 to 16^3', () => {
    const models = getTripleRectModels();
    expect(models).toHaveLength(4);

    for (const model of models) {
      const res = evaluateTripleIntegralRectangular({
        modelId: model.id,
        gridN: 6,
        sliceAxis: 'z',
        sliceIndex: 1
      });
      const rows = res.convergenceRows;
      expect(rows).toHaveLength(4);
      expect(rows[3]!.absError).toBeLessThan(rows[0]!.absError);
    }
  });

  it('computes first-octant tetrahedron volume 4/3 and symmetric cross-section 0.5*(2-t)^2', () => {
    const res = evaluateTripleIntegralRectangular({
      modelId: 'thomas-ex1-tetrahedron-volume',
      gridN: 6,
      sliceAxis: 'z',
      sliceIndex: 0
    });

    expect(res.exactVolume).toBeCloseTo(4 / 3, 10);
    expect(res.exactIntegral).toBeCloseTo(4 / 3, 10);
    expect(res.occupancyRatio).toBeCloseTo(1 / 6, 10);
    // At t = 1: slice area = 0.5 * (2 - 1)^2 = 0.5
    expect(evaluateTripleRectSliceIntegral('thomas-ex1-tetrahedron-volume', 'z', 1)).toBeCloseTo(
      0.5,
      10
    );
    expect(evaluateTripleRectSliceIntegral('thomas-ex1-tetrahedron-volume', 'x', 1)).toBeCloseTo(
      0.5,
      10
    );
  });

  it('computes parabolic tunnel triple integral 64/3 across all 3 slice axes', () => {
    const resZ = evaluateTripleIntegralRectangular({
      modelId: 'thomas-ex2-parabolic-tunnel',
      gridN: 6,
      sliceAxis: 'z',
      sliceIndex: 2
    });

    expect(resZ.exactVolume).toBeCloseTo(32 / 3, 10);
    expect(resZ.exactIntegral).toBeCloseTo(64 / 3, 10);
    expect(resZ.averageValue).toBeCloseTo(2, 10);
    // z = 0 -> S_z(0) = 4*sqrt(4) = 8; y = 1 -> S_y(1) = 32/3; x = 1 -> S_x(1) = 12
    expect(evaluateTripleRectSliceIntegral('thomas-ex2-parabolic-tunnel', 'z', 0)).toBeCloseTo(8, 10);
    expect(evaluateTripleRectSliceIntegral('thomas-ex2-parabolic-tunnel', 'y', 1)).toBeCloseTo(
      32 / 3,
      10
    );
    expect(evaluateTripleRectSliceIntegral('thomas-ex2-parabolic-tunnel', 'x', 1)).toBeCloseTo(12, 10);
  });

  it('exhibits exact 4x O(1/n^2) midpoint error reduction on quadratic 3D box', () => {
    const res = evaluateTripleIntegralRectangular({
      modelId: 'thomas-ex3-box-quadratic',
      gridN: 8,
      sliceAxis: 'z',
      sliceIndex: 3
    });

    expect(res.exactIntegral).toBeCloseTo(32, 10);
    expect(res.averageValue).toBeCloseTo(4, 10);
    const err4 = res.convergenceRows[0]!.absError;
    const err8 = res.convergenceRows[1]!.absError;
    const err16 = res.convergenceRows[3]!.absError;
    expect(err4).toBeCloseTo(0.5, 10);
    expect(err8).toBeCloseTo(0.125, 10);
    expect(err16).toBeCloseTo(0.03125, 10);
  });

  it('computes AI 3D occupancy dome volume pi/6 and quarter-disk slice area', () => {
    const res = evaluateTripleIntegralRectangular({
      modelId: 'ai-3d-occupancy-dome',
      gridN: 8,
      sliceAxis: 'z',
      sliceIndex: 0
    });

    expect(res.exactVolume).toBeCloseTo(Math.PI / 6, 10);
    expect(res.occupancyRatio).toBeCloseTo(Math.PI / 6, 10);
    expect(evaluateTripleRectSliceIntegral('ai-3d-occupancy-dome', 'z', 0)).toBeCloseTo(
      Math.PI / 4,
      10
    );
  });
});
