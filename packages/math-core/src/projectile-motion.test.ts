import { describe, expect, it } from 'vitest';
import {
  evaluateProjectileMotion,
  getProjectileModel,
  listProjectileModels
} from './projectile-motion';

describe('projectile-motion math-core (Thomas 13.2)', () => {
  it('lists all 4 canonical Thomas 13.2 vector integral and projectile models', () => {
    const models = listProjectileModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'ideal-projectile-45',
      'elevated-launch-cliff',
      'crosswind-3d-projectile',
      'vector-ivp-antiderivative'
    ]);
  });

  it('evaluates ideal-projectile-45 golden values at t = 1.00 (Thomas Ex. 3)', () => {
    const res = evaluateProjectileMotion({
      modelId: 'ideal-projectile-45',
      parameterT: 1.0
    });

    const vComp = 20 * Math.SQRT1_2;
    expect(res.positionR.x).toBeCloseTo(vComp, 6);
    expect(res.positionR.y).toBe(0);
    expect(res.positionR.z).toBeCloseTo(vComp - 4.9, 6);
    expect(res.velocityV.z).toBeCloseTo(vComp - 9.8, 6);
    expect(res.maxHeight).toBeCloseTo(200 / 19.6, 6);
    expect(res.flightTime).toBeCloseTo((2 * vComp) / 9.8, 6);
    expect(res.horizontalRange).toBeCloseTo(400 / 9.8, 6);
    expect(res.deltaVelocityIntegral.z).toBeCloseTo(-9.8, 6);
  });

  it('evaluates elevated-launch-cliff golden values at t = 1.00 (Thomas Ex. 5)', () => {
    const res = evaluateProjectileMotion({
      modelId: 'elevated-launch-cliff',
      parameterT: 1.0
    });

    expect(res.positionR.x).toBeCloseTo(12.5 * Math.sqrt(3), 6);
    expect(res.positionR.z).toBeCloseTo(22.6, 6);
    expect(res.velocityV.z).toBeCloseTo(2.7, 6);
    expect(res.maxHeight).toBeCloseTo(15 + (12.5 * 12.5) / 19.6, 6);
    expect(res.flightTime).toBeCloseTo(3.440724, 5);
    expect(res.horizontalRange).toBeCloseTo(74.49386, 5);
  });

  it('evaluates crosswind-3d-projectile lateral drift and 3D speed at t = 1.00', () => {
    const res = evaluateProjectileMotion({
      modelId: 'crosswind-3d-projectile',
      parameterT: 1.0
    });

    expect(res.positionR.y).toBeCloseTo(1.0, 6);
    expect(res.velocityV.y).toBeCloseTo(2.0, 6);
    expect(res.speed).toBeCloseTo(Math.hypot(14.14213562, 2.0, 4.34213562), 6);
    expect(res.impactCrosswindDrift).toBeCloseTo(res.flightTime * res.flightTime, 6);
  });

  it('evaluates vector-ivp-antiderivative exact definite integrals at t = 1.00', () => {
    const res = evaluateProjectileMotion({
      modelId: 'vector-ivp-antiderivative',
      parameterT: 1.0
    });

    expect(res.isLaunchConfigurable).toBe(false);
    expect(res.positionR.x).toBeCloseTo(3.0, 6);
    expect(res.positionR.y).toBeCloseTo(4 * (1 - Math.cos(1)), 6);
    expect(res.positionR.z).toBeCloseTo(9.8, 6);
    expect(res.velocityV.x).toBeCloseTo(5.0, 6);
    expect(res.velocityV.y).toBeCloseTo(4 * Math.sin(1), 6);
    expect(res.velocityV.z).toBeCloseTo(4.9, 6);
    expect(res.peakTime).toBeCloseTo(1.5, 6);
    expect(res.maxHeight).toBeCloseTo(11.025, 6);
    expect(res.flightTime).toBeCloseTo(3.0, 6);
  });

  it('clamps parameterT, initialSpeed, launchAngleDeg and rejects non-finite inputs', () => {
    const res = evaluateProjectileMotion({
      modelId: 'ideal-projectile-45',
      parameterT: 50,
      initialSpeed: 100,
      launchAngleDeg: 5
    });
    expect(res.initialSpeed).toBe(40);
    expect(res.launchAngleDeg).toBe(15);
    expect(res.parameterT).toBeCloseTo(res.flightTime, 6);

    expect(getProjectileModel('ideal-projectile-45').gravity).toBe(9.8);

    expect(() =>
      evaluateProjectileMotion({
        modelId: 'ideal-projectile-45',
        parameterT: Number.NaN
      })
    ).toThrow(/finite/);

    expect(() =>
      evaluateProjectileMotion({
        modelId: 'ideal-projectile-45',
        parameterT: 1,
        initialSpeed: Number.POSITIVE_INFINITY
      })
    ).toThrow(/finite/);
  });
});
