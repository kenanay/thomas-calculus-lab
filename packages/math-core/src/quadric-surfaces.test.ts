import { describe, expect, it } from 'vitest';
import {
  evaluateQuadricSurface,
  getQuadricSurfaceModel,
  listQuadricSurfaceModels
} from './quadric-surfaces';

describe('quadric-surfaces math-core (Thomas 12.6)', () => {
  it('lists all 4 canonical quadric surface models', () => {
    const models = listQuadricSurfaceModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'ellipsoid-level-surface',
      'elliptic-paraboloid-bowl',
      'hyperbolic-paraboloid-saddle',
      'hyperboloid-one-sheet'
    ]);
  });

  it('evaluates ellipsoid-level-surface golden values at s = 1.00 (Thomas Ex. 2)', () => {
    const res = evaluateQuadricSurface({
      modelId: 'ellipsoid-level-surface',
      parameterS: 1.0
    });

    expect(res.surfaceZ).toBeCloseTo(1.0, 6);
    expect(res.traceScaleK).toBeCloseTo(15 / 16, 6);
    expect(res.traceSemiAxisA).toBeCloseTo(Math.sqrt(15) / 2, 6);
    expect(res.traceSemiAxisB).toBeCloseTo((3 * Math.sqrt(15)) / 4, 6);
    expect(res.traceArea).toBeCloseTo((45 * Math.PI) / 8, 6);
    expect(res.gaussianCurvatureProduct).toBeCloseTo(1 / 9, 6);
  });

  it('evaluates elliptic-paraboloid-bowl golden values at s = 1.00 (Thomas Table 12.1)', () => {
    const res = evaluateQuadricSurface({
      modelId: 'elliptic-paraboloid-bowl',
      parameterS: 1.0
    });

    expect(res.surfaceZ).toBeCloseTo(0.5, 6);
    expect(res.traceSemiAxisA).toBeCloseTo(Math.SQRT2, 6);
    expect(res.traceSemiAxisB).toBeCloseTo((3 * Math.SQRT2) / 2, 6);
    expect(res.traceArea).toBeCloseTo(3 * Math.PI, 6);
    expect(res.gaussianCurvatureProduct).toBeCloseTo(1 / 9, 6);
  });

  it('evaluates hyperbolic-paraboloid-saddle golden values at s = 1.00 (Thomas Ex. 4)', () => {
    const res = evaluateQuadricSurface({
      modelId: 'hyperbolic-paraboloid-saddle',
      parameterS: 1.0
    });

    expect(res.surfaceZ).toBeCloseTo(0.75, 6);
    expect(res.traceSemiAxisA).toBeCloseTo(Math.sqrt(3), 6);
    expect(res.traceSemiAxisB).toBeCloseTo(Math.sqrt(3), 6);
    expect(res.traceArea).toBeCloseTo(3 * Math.PI, 6);
    expect(res.gaussianCurvatureProduct).toBeCloseTo(-0.25, 6);
  });

  it('evaluates hyperboloid-one-sheet golden values at s = 1.00 (Thomas Ex. 3)', () => {
    const res = evaluateQuadricSurface({
      modelId: 'hyperboloid-one-sheet',
      parameterS: 1.0
    });

    expect(res.surfaceZ).toBeCloseTo(1.0, 6);
    expect(res.traceScaleK).toBeCloseTo(1.25, 6);
    expect(res.traceSemiAxisA).toBeCloseTo(Math.sqrt(5), 6);
    expect(res.traceSemiAxisB).toBeCloseTo((3 * Math.sqrt(5)) / 2, 6);
    expect(res.traceArea).toBeCloseTo(7.5 * Math.PI, 6);
  });

  it('clamps parameterS to model bounds and rejects non-finite input', () => {
    const spec = getQuadricSurfaceModel('ellipsoid-level-surface');
    const clampedHigh = evaluateQuadricSurface({
      modelId: 'ellipsoid-level-surface',
      parameterS: 99
    });
    expect(clampedHigh.parameterS).toBe(spec.maxS);

    expect(() =>
      evaluateQuadricSurface({
        modelId: 'ellipsoid-level-surface',
        parameterS: Number.NaN
      })
    ).toThrow(/finite/);
  });
});
