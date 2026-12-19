import {describe, expect, it} from 'vitest';
import {
  computeExactMoments3D,
  evaluateMomentsCenters3D,
  getMoments3DModels
} from './moments-centers-3d';

describe('moments-centers-3d (Thomas 15.6)', () => {
  it('reduces to the geometric centroid when density gradient alpha = 0 across all 4 models', () => {
    const models = getMoments3DModels();
    expect(models).toHaveLength(4);

    for (const model of models) {
      const res = evaluateMomentsCenters3D({
        modelId: model.id,
        alpha: 0,
        gridN: 6
      });
      expect(res.exactMass).toBeCloseTo(model.volume, 10);
      expect(res.exactXBar).toBeCloseTo(model.centroid[0], 10);
      expect(res.exactYBar).toBeCloseTo(model.centroid[1], 10);
      expect(res.exactZBar).toBeCloseTo(model.centroid[2], 10);
      expect(res.shiftFromCentroid).toBeCloseTo(0, 10);
    }
  });

  it('computes exact cube z-gradient center of mass (1, 1, 11/9) and I_z = 64 at alpha = 2', () => {
    const res = evaluateMomentsCenters3D({
      modelId: 'thomas-ex1-cube-z-gradient',
      alpha: 2,
      gridN: 8
    });

    expect(res.exactMass).toBeCloseTo(24, 10);
    expect(res.exactXBar).toBeCloseTo(1, 10);
    expect(res.exactYBar).toBeCloseTo(1, 10);
    expect(res.exactZBar).toBeCloseTo(11 / 9, 10);
    expect(res.exactIz).toBeCloseTo(64, 10);
    expect(res.exactIx).toBeCloseTo(224 / 3, 10);
    // Voxel COM on box with linear density matches within < 0.005
    expect(res.comAbsError).toBeLessThan(0.005);
  });

  it('computes prism wedge COM (6/7, 4/7, 1) at alpha = 2 and matches high-res voxel quadrature', () => {
    const res = evaluateMomentsCenters3D({
      modelId: 'thomas-ex2-prism-wedge',
      alpha: 2,
      gridN: 10
    });

    expect(res.exactMass).toBeCloseTo(28 / 3, 10);
    expect(res.exactXBar).toBeCloseTo(6 / 7, 10);
    expect(res.exactYBar).toBeCloseTo(4 / 7, 10);
    expect(res.exactZBar).toBeCloseTo(1, 10);
    const coarse = evaluateMomentsCenters3D({
      modelId: 'thomas-ex2-prism-wedge',
      alpha: 2,
      gridN: 4
    });
    expect(res.comAbsError).toBeLessThan(0.06);
    expect(res.comAbsError).toBeLessThan(coarse.comAbsError);
  });

  it('computes tetrahedron density COM (0.45, 0.45, 0.65) at alpha = 2', () => {
    const exact = computeExactMoments3D('thomas-ex3-tetrahedron-density', 2);
    expect(exact.mass).toBeCloseTo(8 / 3, 10);
    expect(exact.xBar).toBeCloseTo(0.45, 10);
    expect(exact.yBar).toBeCloseTo(0.45, 10);
    expect(exact.zBar).toBeCloseTo(0.65, 10);
    expect(exact.iz).toBeCloseTo(16 / 15 + 32 / 45, 10);
  });

  it('computes AI weighted spatial attention expected position (29/54, 14/27, 31/54) at alpha = 2', () => {
    const res = evaluateMomentsCenters3D({
      modelId: 'ai-weighted-spatial-attention',
      alpha: 2,
      gridN: 8
    });

    expect(res.exactMass).toBeCloseTo(4.5, 10);
    expect(res.exactXBar).toBeCloseTo(29 / 54, 10);
    expect(res.exactYBar).toBeCloseTo(14 / 27, 10);
    expect(res.exactZBar).toBeCloseTo(31 / 54, 10);
    expect(res.comAbsError).toBeLessThan(0.003);
    // Shift grows monotonically with alpha
    const rows = res.alphaRows;
    expect(rows[3]!.shiftFromCentroid).toBeGreaterThan(rows[2]!.shiftFromCentroid);
    expect(rows[2]!.shiftFromCentroid).toBeGreaterThan(rows[1]!.shiftFromCentroid);
  });
});
