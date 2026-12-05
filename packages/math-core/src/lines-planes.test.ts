import { describe, expect, it } from 'vitest';
import {
  evaluateLinesPlanes,
  getLinesPlanesModel,
  listLinesPlanesModels
} from './lines-planes';

describe('lines-planes math-core (Thomas 12.5)', () => {
  it('lists all 4 canonical 3D lines and planes models', () => {
    const models = listLinesPlanesModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'ray-plane-intersection',
      'thomas-line-plane-hit',
      'two-planes-intersection-line',
      'decision-hyperplane-margin'
    ]);
  });

  it('evaluates ray-plane-intersection golden values at t = 1.00 (Thomas Ex. 5)', () => {
    const res = evaluateLinesPlanes({
      modelId: 'ray-plane-intersection',
      parameterT: 1.0
    });

    expect(res.pointOnLine).toEqual({ x: 2, y: 2, z: 2 });
    expect(res.displacementP0S).toEqual({ x: 0, y: -2, z: 5 });
    expect(res.crossP0SV).toEqual({ x: 1, y: 5, z: 2 });
    expect(res.pointToLineDistance).toBeCloseTo(Math.sqrt(5), 6);
    expect(res.intersectionT).toBeCloseTo(2.0, 6);
    expect(res.intersectionPoint).toEqual({ x: 3, y: 1, z: 4 });
    expect(res.pointOnLineToPlaneDistance).toBeCloseTo(5 / 3, 6);
    expect(res.queryPointSToPlaneDistance).toBeCloseTo(2 / 3, 6);
  });

  it('evaluates thomas-line-plane-hit golden values at t = 1.00 (Thomas Ex. 8–9)', () => {
    const res = evaluateLinesPlanes({
      modelId: 'thomas-line-plane-hit',
      parameterT: 1.0
    });

    expect(res.pointOnLine).toEqual({ x: 2, y: 0, z: 1 });
    expect(res.intersectionT).toBeCloseTo(1.0, 6);
    expect(res.intersectionPoint).toEqual({ x: 2, y: 0, z: 1 });
    expect(res.pointOnLineToPlaneDistance).toBeCloseTo(0, 6);
    expect(res.pointToLineDistance).toBeCloseTo((5 * Math.sqrt(2)) / 3, 6);
    expect(res.queryPointSToPlaneDistance).toBeCloseTo(11 / 7, 6);
  });

  it('evaluates two-planes-intersection-line golden values at t = 1.00 (Thomas Ex. 7 & 10)', () => {
    const res = evaluateLinesPlanes({
      modelId: 'two-planes-intersection-line',
      parameterT: 1.0
    });

    expect(res.pointOnLine).toEqual({ x: 4, y: 1, z: 2 });
    expect(res.planesIntersectionDirection).toEqual({ x: 14, y: 2, z: 15 });
    expect(res.dihedralAngleCosine).toBeCloseTo(4 / 21, 6);
    expect(res.dihedralAngleDeg).toBeCloseTo(79.019425, 5);
    expect(res.pointOnLineToPlaneDistance).toBeCloseTo(13 / 7, 6);
  });

  it('evaluates decision-hyperplane-margin golden values at t = 1.00', () => {
    const res = evaluateLinesPlanes({
      modelId: 'decision-hyperplane-margin',
      parameterT: 1.0
    });

    expect(res.pointOnLine).toEqual({ x: 1, y: 3, z: 3 });
    expect(res.intersectionT).toBeCloseTo(5 / 9, 6);
    expect(res.pointOnLineToPlaneDistance).toBeCloseTo(4 / 3, 6);
    expect(res.queryPointSToPlaneDistance).toBeCloseTo(5 / 3, 6);
    expect(res.dihedralAngleDeg).toBeCloseTo(90.0, 6);
  });

  it('clamps parameterT to model bounds and rejects non-finite input', () => {
    const spec = getLinesPlanesModel('ray-plane-intersection');
    const clampedHigh = evaluateLinesPlanes({
      modelId: 'ray-plane-intersection',
      parameterT: 99
    });
    expect(clampedHigh.parameterT).toBe(spec.maxT);

    expect(() =>
      evaluateLinesPlanes({
        modelId: 'ray-plane-intersection',
        parameterT: Number.NaN
      })
    ).toThrow(/finite/);
  });
});
