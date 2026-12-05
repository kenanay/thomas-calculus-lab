import { describe, expect, it } from 'vitest';
import {
  evaluateCrossProduct,
  getCrossProductModel,
  listCrossProductModels
} from './cross-product';

describe('cross-product math-core (Thomas 12.4)', () => {
  it('lists all 4 canonical 3D cross product & box product models', () => {
    const models = listCrossProductModels();
    expect(models.map((m) => m.id)).toEqual([
      'surface-normal-area',
      'plane-unit-normal',
      'mechanical-torque',
      'parallelepiped-box-volume'
    ]);
  });

  it('evaluates surface-normal-area golden values at t = 1.00 (Thomas Ex. 1)', () => {
    const res = evaluateCrossProduct({
      modelId: 'surface-normal-area',
      t: 1.0
    });

    expect(res.crossUV).toEqual({ x: -2, y: -6, z: 10 });
    expect(res.parallelogramArea).toBeCloseTo(Math.sqrt(140), 6);
    expect(res.triangleArea).toBeCloseTo(Math.sqrt(35), 6);
    expect(res.unitNormal.x).toBeCloseTo(-2 / Math.sqrt(140), 6);
    expect(res.unitNormal.y).toBeCloseTo(-6 / Math.sqrt(140), 6);
    expect(res.unitNormal.z).toBeCloseTo(10 / Math.sqrt(140), 6);
    expect(res.boxVolume).toBeCloseTo(16.0, 6);
  });

  it('evaluates plane-unit-normal golden values at t = 1.00 (Thomas Ex. 2–3)', () => {
    const res = evaluateCrossProduct({
      modelId: 'plane-unit-normal',
      t: 1.0
    });

    expect(res.crossUV).toEqual({ x: -6, y: 0, z: 6 });
    expect(res.parallelogramArea).toBeCloseTo(6 * Math.sqrt(2), 6);
    expect(res.triangleArea).toBeCloseTo(3 * Math.sqrt(2), 6);
    expect(res.unitNormal.x).toBeCloseTo(-1 / Math.sqrt(2), 6);
    expect(res.unitNormal.y).toBeCloseTo(0.0, 6);
    expect(res.unitNormal.z).toBeCloseTo(1 / Math.sqrt(2), 6);
    expect(res.boxVolume).toBeCloseTo(6.0, 6);
  });

  it('evaluates mechanical-torque exact Pythagorean quadruple at t = 1.00', () => {
    const res = evaluateCrossProduct({
      modelId: 'mechanical-torque',
      t: 1.0
    });

    expect(res.crossUV).toEqual({ x: -4, y: -6, z: 12 });
    expect(res.parallelogramArea).toBeCloseTo(14.0, 6);
    expect(res.triangleArea).toBeCloseTo(7.0, 6);
    expect(res.unitNormal.x).toBeCloseTo(-2 / 7, 6);
    expect(res.unitNormal.y).toBeCloseTo(-3 / 7, 6);
    expect(res.unitNormal.z).toBeCloseTo(6 / 7, 6);
    expect(res.boxVolume).toBeCloseTo(26.0, 6);
  });

  it('evaluates parallelepiped-box-volume golden values at t = 1.00 (Thomas Ex. 6)', () => {
    const res = evaluateCrossProduct({
      modelId: 'parallelepiped-box-volume',
      t: 1.0
    });

    expect(res.crossUV).toEqual({ x: -6, y: 1, z: 4 });
    expect(res.parallelogramArea).toBeCloseTo(Math.sqrt(53), 6);
    expect(res.triangleArea).toBeCloseTo(0.5 * Math.sqrt(53), 6);
    expect(res.signedBoxProduct).toBeCloseTo(23.0, 6);
    expect(res.boxVolume).toBeCloseTo(23.0, 6);
  });

  it('clamps out-of-range t and rejects non-finite t or invalid modelId', () => {
    const clamped = evaluateCrossProduct({
      modelId: 'surface-normal-area',
      t: 99
    });
    expect(clamped.t).toBe(4.0);

    expect(() =>
      evaluateCrossProduct({ modelId: 'surface-normal-area', t: Number.NaN })
    ).toThrow(/finite/);
    expect(() => getCrossProductModel('invalid' as never)).toThrow(/Unknown/);
  });
});
