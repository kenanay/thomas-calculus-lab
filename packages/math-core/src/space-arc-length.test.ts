import { describe, expect, it } from 'vitest';
import {
  evaluateSpaceArcLength,
  getSpaceArcLengthModel,
  listSpaceArcLengthModels
} from './space-arc-length';

describe('space-arc-length math-core (Thomas 13.3)', () => {
  it('lists all 4 canonical Thomas 13.3 space arc length models', () => {
    const models = listSpaceArcLengthModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'helix-345',
      'twisted-cubic-exact',
      'conical-exponential-spiral',
      'lissajous-3d-ribbon'
    ]);
  });

  it('evaluates helix-345 golden values at t = 1.00, n = 8 (Thomas Ex. 1 & 3)', () => {
    const res = evaluateSpaceArcLength({
      modelId: 'helix-345',
      parameterT: 1.0,
      polygonSegments: 8
    });

    expect(res.speedDsDt).toBeCloseTo(5.0, 6);
    expect(res.exactArcLength).toBeCloseTo(5.0, 6);
    expect(res.polygonalLength).toBeCloseTo(4.998829, 6);
    expect(res.approximationError).toBeCloseTo(0.001171, 6);
    expect(res.unitTangentT.z).toBeCloseTo(0.8, 6);
  });

  it('evaluates twisted-cubic-exact algebraic integral s(t) = t + 2/3 t^3 at t = 1.00', () => {
    const res = evaluateSpaceArcLength({
      modelId: 'twisted-cubic-exact',
      parameterT: 1.0,
      polygonSegments: 8
    });

    expect(res.speedDsDt).toBeCloseTo(3.0, 6);
    expect(res.exactArcLength).toBeCloseTo(5 / 3, 6);
    expect(res.polygonalLength).toBeLessThanOrEqual(res.exactArcLength);
    expect(res.unitTangentT.x).toBeCloseTo(1 / 3, 6);
  });

  it('evaluates conical-exponential-spiral s(t) = sqrt(3)*(e^t - 1) at t = 1.00, n = 8', () => {
    const res = evaluateSpaceArcLength({
      modelId: 'conical-exponential-spiral',
      parameterT: 1.0,
      polygonSegments: 8
    });

    expect(res.speedDsDt).toBeCloseTo(Math.sqrt(3) * Math.E, 6);
    expect(res.exactArcLength).toBeCloseTo(2.976151, 6);
    expect(res.polygonalLength).toBeCloseTo(2.974861, 6);
    expect(res.approximationError).toBeCloseTo(0.00129, 6);
  });

  it('demonstrates monotonic polygonal convergence on lissajous-3d-ribbon', () => {
    const res = evaluateSpaceArcLength({
      modelId: 'lissajous-3d-ribbon',
      parameterT: 1.0,
      polygonSegments: 8
    });

    const errors = res.convergenceRows.map((row) => row.absoluteError);
    for (let i = 1; i < errors.length; i++) {
      const curr = errors[i];
      const prev = errors[i - 1];
      expect(curr).toBeDefined();
      expect(prev).toBeDefined();
      if (curr !== undefined && prev !== undefined) {
        expect(curr).toBeLessThan(prev);
      }
    }
    expect(res.relativeAccuracyPct).toBeGreaterThan(99);
  });

  it('clamps parameterT and polygonSegments and rejects non-finite inputs', () => {
    const spec = getSpaceArcLengthModel('helix-345');
    const clamped = evaluateSpaceArcLength({
      modelId: 'helix-345',
      parameterT: 99,
      polygonSegments: 500
    });
    expect(clamped.parameterT).toBe(spec.maxT);
    expect(clamped.polygonSegments).toBe(64);

    expect(() =>
      evaluateSpaceArcLength({
        modelId: 'helix-345',
        parameterT: Number.NaN,
        polygonSegments: 8
      })
    ).toThrow(/finite/);

    expect(() =>
      evaluateSpaceArcLength({
        modelId: 'helix-345',
        parameterT: 1,
        polygonSegments: Number.POSITIVE_INFINITY
      })
    ).toThrow(/finite/);
  });
});
