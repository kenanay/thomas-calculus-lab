import { describe, expect, it } from 'vitest';
import {
  evaluatePolarKinematics,
  getPolarKinematicsModel,
  listPolarKinematicsModels
} from './polar-kinematics';

describe('polar-kinematics math-core (Thomas 13.6)', () => {
  it('lists all 4 canonical Thomas 13.6 polar kinematics models', () => {
    const models = listPolarKinematicsModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'archimedean-radar-spiral',
      'logarithmic-drone-tracker',
      'cardioid-lidar-scan',
      'kepler-elliptical-orbit'
    ]);
  });

  it('evaluates archimedean-radar-spiral exact integer Coriolis 3-4-5 values at t = 1.00', () => {
    const res = evaluatePolarKinematics({
      modelId: 'archimedean-radar-spiral',
      parameterT: 1.0
    });

    expect(res.r).toBeCloseTo(3.0, 6);
    expect(res.vRadial).toBeCloseTo(2.0, 6);
    expect(res.vTransverse).toBeCloseTo(3.0, 6);
    expect(res.speed).toBeCloseTo(Math.sqrt(13), 6);
    expect(res.aRadial).toBeCloseTo(-3.0, 6);
    expect(res.coriolisTerm).toBeCloseTo(4.0, 6);
    expect(res.aTransverse).toBeCloseTo(4.0, 6);
    expect(res.accelNorm).toBeCloseTo(5.0, 6);
    expect(res.arealVelocityDaDt).toBeCloseTo(4.5, 6);

    // u_r and u_theta are orthonormal
    const dotBasis =
      res.unitRadialUr.x * res.unitTransverseUTheta.x +
      res.unitRadialUr.y * res.unitTransverseUTheta.y;
    expect(dotBasis).toBeCloseTo(0.0, 12);
  });

  it('evaluates logarithmic-drone-tracker golden values at t = 1.00', () => {
    const res = evaluatePolarKinematics({
      modelId: 'logarithmic-drone-tracker',
      parameterT: 1.0
    });

    const eHalf = Math.exp(0.5);
    expect(res.r).toBeCloseTo(2 * eHalf, 6);
    expect(res.vRadial).toBeCloseTo(eHalf, 6);
    expect(res.vTransverse).toBeCloseTo(2 * eHalf, 6);
    expect(res.aRadial).toBeCloseTo(-1.5 * eHalf, 6);
    expect(res.aTransverse).toBeCloseTo(2 * eHalf, 6);
    expect(res.accelNorm).toBeCloseTo(2.5 * eHalf, 6);
  });

  it('evaluates cardioid-lidar-scan with all four polar acceleration terms active', () => {
    const res = evaluatePolarKinematics({
      modelId: 'cardioid-lidar-scan',
      parameterT: 1.0
    });

    expect(res.r).toBeCloseTo(2 * (1 + Math.cos(1)), 6);
    expect(res.thetaDoubleDot).toBe(1);
    expect(res.aRadial).toBeCloseTo(-2 - 4 * Math.cos(1), 6);
    expect(res.aTransverse).toBeCloseTo(
      2 + 2 * Math.cos(1) - 4 * Math.sin(1),
      6
    );
  });

  it('verifies Kepler Second Law (constant dA/dt = 3 and a_theta = 0) and inverse-square gravity on kepler-elliptical-orbit', () => {
    for (const tVal of [0.0, 1.0, 2.5, 4.0]) {
      const res = evaluatePolarKinematics({
        modelId: 'kepler-elliptical-orbit',
        parameterT: tVal
      });

      expect(res.angularMomentumH).toBeCloseTo(6.0, 8);
      expect(res.arealVelocityDaDt).toBeCloseTo(3.0, 8);
      expect(res.aTransverse).toBeCloseTo(0.0, 8);
      expect(res.aRadial).toBeCloseTo(-12 / (res.r * res.r), 8);
    }
  });

  it('clamps parameterT to model bounds and rejects non-finite input', () => {
    const spec = getPolarKinematicsModel('archimedean-radar-spiral');
    const clamped = evaluatePolarKinematics({
      modelId: 'archimedean-radar-spiral',
      parameterT: 99
    });
    expect(clamped.parameterT).toBe(spec.maxT);

    expect(() =>
      evaluatePolarKinematics({
        modelId: 'archimedean-radar-spiral',
        parameterT: Number.NaN
      })
    ).toThrow(/finite/);
  });
});
