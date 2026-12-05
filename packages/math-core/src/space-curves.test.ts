import { describe, expect, it } from 'vitest';
import {
  evaluateSpaceCurve,
  getSpaceCurveModel,
  listSpaceCurveModels
} from './space-curves';

describe('space-curves math-core (Thomas 13.1)', () => {
  it('lists all 4 canonical 3D space curve models', () => {
    const models = listSpaceCurveModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'circular-helix',
      'twisted-cubic-trajectory',
      'viviani-glider-curve',
      'spherical-constant-length'
    ]);
  });

  it('evaluates circular-helix golden values at t = 1.00 (Thomas Ex. 3)', () => {
    const res = evaluateSpaceCurve({
      modelId: 'circular-helix',
      parameterT: 1.0
    });

    expect(res.positionR.x).toBeCloseTo(2 * Math.cos(1), 6);
    expect(res.positionR.y).toBeCloseTo(2 * Math.sin(1), 6);
    expect(res.positionR.z).toBeCloseTo(1.5, 6);
    expect(res.speed).toBeCloseTo(2.5, 6);
    expect(res.unitTangentT.z).toBeCloseTo(0.6, 6);
    expect(res.accelerationNorm).toBeCloseTo(2.0, 6);
    expect(res.dotVA).toBeCloseTo(0, 6);
  });

  it('evaluates twisted-cubic-trajectory golden values at t = 1.00', () => {
    const res = evaluateSpaceCurve({
      modelId: 'twisted-cubic-trajectory',
      parameterT: 1.0
    });

    expect(res.positionR.x).toBeCloseTo(1, 6);
    expect(res.positionR.y).toBeCloseTo(1, 6);
    expect(res.positionR.z).toBeCloseTo(2 / 3, 6);
    expect(res.velocityV).toEqual({ x: 1, y: 2, z: 2 });
    expect(res.speed).toBeCloseTo(3.0, 6);
    expect(res.unitTangentT.x).toBeCloseTo(1 / 3, 6);
    expect(res.unitTangentT.y).toBeCloseTo(2 / 3, 6);
    expect(res.unitTangentT.z).toBeCloseTo(2 / 3, 6);
    expect(res.accelerationNorm).toBeCloseTo(2 * Math.sqrt(5), 6);
  });

  it('evaluates viviani-glider-curve golden values at t = 1.00 (Thomas Ex. 4)', () => {
    const res = evaluateSpaceCurve({
      modelId: 'viviani-glider-curve',
      parameterT: 1.0
    });

    expect(res.speed).toBeCloseTo(Math.sqrt(5), 6);
    expect(res.accelerationNorm).toBeCloseTo(Math.sqrt(5), 6);
    expect(res.dotVA).toBeCloseTo(1.0, 6);
  });

  it('evaluates spherical-constant-length golden values at t = 1.00 (Thomas p. 757)', () => {
    const res = evaluateSpaceCurve({
      modelId: 'spherical-constant-length',
      parameterT: 1.0
    });

    expect(res.positionNorm).toBeCloseTo(3.0, 6);
    expect(res.speed).toBeCloseTo(3.0, 6);
    expect(res.accelerationNorm).toBeCloseTo(3.0, 6);
    expect(res.dotRV).toBeCloseTo(0.0, 6);
    expect(res.dotVA).toBeCloseTo(0.0, 6);
  });

  it('clamps parameterT to model bounds and rejects non-finite input', () => {
    const spec = getSpaceCurveModel('circular-helix');
    const clampedHigh = evaluateSpaceCurve({
      modelId: 'circular-helix',
      parameterT: 99
    });
    expect(clampedHigh.parameterT).toBe(spec.maxT);

    expect(() =>
      evaluateSpaceCurve({
        modelId: 'circular-helix',
        parameterT: Number.NaN
      })
    ).toThrow(/finite/);
  });
});
