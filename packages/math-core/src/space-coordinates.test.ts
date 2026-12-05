import { describe, expect, it } from 'vitest';
import {
  evaluateSpaceCoordinateLab,
  listSpaceCoordinateModels
} from './space-coordinates';

describe('space-coordinates math-core (Thomas 12.1)', () => {
  it('lists all 4 canonical 3D space and sphere models', () => {
    const models = listSpaceCoordinateModels();
    expect(models.map((m) => m.id)).toEqual([
      'space-distance-box',
      'standard-sphere',
      'completed-square-sphere',
      'spherical-shell'
    ]);
  });

  it('evaluates canonical Space Distance Box P1(2,1,5) and P2(-2,3,2) at z = 2.00 (Thomas Example 3)', () => {
    const result = evaluateSpaceCoordinateLab({
      modelId: 'space-distance-box',
      z: 2.0
    });

    expect(result.z).toBeCloseTo(2.0, 6);
    expect(result.distance3D).toBeCloseTo(5.385165, 6);
    expect(result.planarDistanceXY).toBeCloseTo(4.472136, 6);
    expect(result.zAxisDistance).toBeCloseTo(3.605551, 6);
    expect(result.midpoint.x).toBeCloseTo(0.0, 6);
    expect(result.midpoint.y).toBeCloseTo(2.0, 6);
    expect(result.midpoint.z).toBeCloseTo(3.5, 6);
    expect(result.isInsideSphere).toBe(true);
    expect(result.tableRows).toHaveLength(7);
  });

  it('evaluates Standard Sphere (x-1)^2 + (y+2)^2 + (z-1)^2 = 16 at z = 2.00', () => {
    const result = evaluateSpaceCoordinateLab({
      modelId: 'standard-sphere',
      z: 2.0
    });

    expect(result.sphereRadiusA).toBeCloseTo(4.0, 6);
    expect(result.sliceRadius).toBeCloseTo(3.872983, 6);
    expect(result.distance3D).toBeCloseTo(2.44949, 6);
    expect(result.planarDistanceXY).toBeCloseTo(2.236068, 6);
    expect(result.zAxisDistance).toBeCloseTo(3.162278, 6);
    expect(result.isInsideSphere).toBe(true);
  });

  it('evaluates Completed-Square Sphere x^2+y^2+z^2+3x-4z+1=0 at z = 2.00 (Thomas Example 5)', () => {
    const result = evaluateSpaceCoordinateLab({
      modelId: 'completed-square-sphere',
      z: 2.0
    });

    expect(result.referencePoint.x).toBeCloseTo(-1.5, 6);
    expect(result.referencePoint.y).toBeCloseTo(0.0, 6);
    expect(result.referencePoint.z).toBeCloseTo(2.0, 6);
    expect(result.sphereRadiusA).toBeCloseTo(2.291288, 6);
    expect(result.sliceRadius).toBeCloseTo(2.291288, 6);
    expect(result.distance3D).toBeCloseTo(1.802776, 6);
    expect(result.isInsideSphere).toBe(true);
  });

  it('evaluates Spherical Shell 1 <= x^2+y^2+z^2 <= 9 at z = 2.00', () => {
    const result = evaluateSpaceCoordinateLab({
      modelId: 'spherical-shell',
      z: 2.0
    });

    expect(result.sphereRadiusA).toBeCloseTo(3.0, 6);
    expect(result.sliceRadius).toBeCloseTo(2.236068, 6);
    expect(result.distance3D).toBeCloseTo(2.44949, 6);
    expect(result.planarDistanceXY).toBeCloseTo(1.414214, 6);
    expect(result.isInsideSphere).toBe(true);
  });

  it('clamps non-finite or out-of-range z inputs safely', () => {
    const nanRes = evaluateSpaceCoordinateLab({
      modelId: 'space-distance-box',
      z: Number.NaN
    });
    expect(nanRes.z).toBeCloseTo(-2.0, 6);

    const highRes = evaluateSpaceCoordinateLab({
      modelId: 'space-distance-box',
      z: 99
    });
    expect(highRes.z).toBeCloseTo(6.0, 6);
  });
});
