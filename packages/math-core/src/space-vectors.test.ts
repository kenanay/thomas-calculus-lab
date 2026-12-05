import { describe, expect, it } from 'vitest';
import {
  evaluateSpaceVectorLab,
  listSpaceVectorModels,
  normalizeVector3D
} from './space-vectors';

describe('space-vectors math-core (Thomas 12.2)', () => {
  it('lists all 4 canonical 3D vector models', () => {
    const models = listSpaceVectorModels();
    expect(models.map((m) => m.id)).toEqual([
      'displacement-combination',
      'unit-velocity-decomposition',
      'planar-force-resultant',
      'midpoint-interpolation'
    ]);
  });

  it('evaluates Displacement Combination u=<-2,-2,1>, v=<4,2,4> at k = 1.50 (Thomas Example 1 & 3)', () => {
    const result = evaluateSpaceVectorLab({
      modelId: 'displacement-combination',
      k: 1.5
    });

    expect(result.k).toBeCloseTo(1.5, 6);
    expect(result.normU).toBeCloseTo(3.0, 6);
    expect(result.normV).toBeCloseTo(6.0, 6);
    expect(result.resultantW).toEqual({ x: 4, y: 1, z: 7 });
    expect(result.normW).toBeCloseTo(8.124038, 6);
    expect(result.unitW.x).toBeCloseTo(0.492366, 6);
    expect(result.unitW.y).toBeCloseTo(0.123091, 6);
    expect(result.unitW.z).toBeCloseTo(0.86164, 6);
    expect(result.midpointUV).toEqual({ x: 1, y: 0, z: 2.5 });
    expect(result.tableRows).toHaveLength(7);
  });

  it('evaluates Unit Velocity Decomposition u=<1,-2,2>, v=<2,2,-1> at k = 1.50', () => {
    const result = evaluateSpaceVectorLab({
      modelId: 'unit-velocity-decomposition',
      k: 1.5
    });

    expect(result.normU).toBeCloseTo(3.0, 6);
    expect(result.normV).toBeCloseTo(3.0, 6);
    expect(result.resultantW).toEqual({ x: 4, y: 1, z: 0.5 });
    expect(result.normW).toBeCloseTo(4.153312, 6);
    expect(result.unitW.x).toBeCloseTo(0.963087, 6);
    expect(result.unitW.y).toBeCloseTo(0.240772, 6);
    expect(result.unitW.z).toBeCloseTo(0.120386, 6);
  });

  it('evaluates Planar Force Resultant u=<4,0,0>, v=<2,4,0> at k = 1.50', () => {
    const result = evaluateSpaceVectorLab({
      modelId: 'planar-force-resultant',
      k: 1.5
    });

    expect(result.resultantW).toEqual({ x: 7, y: 6, z: 0 });
    expect(result.normW).toBeCloseTo(9.219544, 6);
    expect(result.unitW.x).toBeCloseTo(0.759257, 6);
    expect(result.unitW.y).toBeCloseTo(0.650791, 6);
    expect(result.unitW.z).toBeCloseTo(0.0, 6);
  });

  it('evaluates Midpoint Interpolation u=<3,4,0>, v=<-2,0,4> at k = 1.50', () => {
    const result = evaluateSpaceVectorLab({
      modelId: 'midpoint-interpolation',
      k: 1.5
    });

    expect(result.resultantW).toEqual({ x: 0, y: 4, z: 6 });
    expect(result.normW).toBeCloseTo(7.211103, 6);
    expect(result.unitW.x).toBeCloseTo(0.0, 6);
    expect(result.unitW.y).toBeCloseTo(0.5547, 6);
    expect(result.unitW.z).toBeCloseTo(0.83205, 6);
    expect(result.midpointUV).toEqual({ x: 0.5, y: 2, z: 2 });
  });

  it('handles zero vector normalization and clamps non-finite k inputs safely', () => {
    expect(normalizeVector3D({ x: 0, y: 0, z: 0 })).toEqual({
      x: 0,
      y: 0,
      z: 0
    });

    const nanRes = evaluateSpaceVectorLab({
      modelId: 'displacement-combination',
      k: Number.NaN
    });
    expect(nanRes.k).toBeCloseTo(-2.0, 6);
  });
});
