import { describe, expect, it } from 'vitest';
import {
  evaluateAccelerationComponents,
  getAccelerationModel,
  listAccelerationModels
} from './acceleration-components';

describe('acceleration-components math-core (Thomas 13.5)', () => {
  it('lists all 4 canonical Thomas 13.5 TNB and acceleration models', () => {
    const models = listAccelerationModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'twisted-cubic-motion',
      'helix-345-centripetal',
      'planar-quadratic-circle',
      'parabolic-helix-climb'
    ]);
  });

  it('evaluates twisted-cubic-motion exact rational TNB, a_T=4, a_N=2, tau=2/9 at t = 1.00', () => {
    const res = evaluateAccelerationComponents({
      modelId: 'twisted-cubic-motion',
      parameterT: 1.0
    });

    expect(res.speed).toBeCloseTo(3.0, 6);
    expect(res.aTangential).toBeCloseTo(4.0, 6);
    expect(res.aNormal).toBeCloseTo(2.0, 6);
    expect(res.accelNorm).toBeCloseTo(2 * Math.sqrt(5), 6);
    expect(res.curvatureKappa).toBeCloseTo(2 / 9, 6);
    expect(res.torsionTau).toBeCloseTo(2 / 9, 6);
    expect(res.binormalLeakageAB).toBeCloseTo(0.0, 10);

    expect(res.unitTangentT.x).toBeCloseTo(1 / 3, 6);
    expect(res.unitTangentT.y).toBeCloseTo(2 / 3, 6);
    expect(res.unitTangentT.z).toBeCloseTo(2 / 3, 6);

    expect(res.unitNormalN.x).toBeCloseTo(-2 / 3, 6);
    expect(res.unitNormalN.y).toBeCloseTo(-1 / 3, 6);
    expect(res.unitNormalN.z).toBeCloseTo(2 / 3, 6);

    expect(res.unitBinormalB.x).toBeCloseTo(2 / 3, 6);
    expect(res.unitBinormalB.y).toBeCloseTo(-2 / 3, 6);
    expect(res.unitBinormalB.z).toBeCloseTo(1 / 3, 6);

    // Reconstruct a = a_T * T + a_N * N
    expect(res.tangentialVectorAT.x + res.normalVectorAN.x).toBeCloseTo(
      res.accelerationA.x,
      6
    );
    expect(res.tangentialVectorAT.y + res.normalVectorAN.y).toBeCloseTo(
      res.accelerationA.y,
      6
    );
    expect(res.tangentialVectorAT.z + res.normalVectorAN.z).toBeCloseTo(
      res.accelerationA.z,
      6
    );
  });

  it('shows negative a_T < 0 when slowing down while a_N >= 0 remains positive at t = -1.00', () => {
    const res = evaluateAccelerationComponents({
      modelId: 'twisted-cubic-motion',
      parameterT: -1.0
    });

    expect(res.aTangential).toBeCloseTo(-4.0, 6);
    expect(res.aNormal).toBeCloseTo(2.0, 6);
    expect(res.torsionTau).toBeCloseTo(2 / 9, 6);
  });

  it('evaluates helix-345-centripetal uniform speed a_T=0, a_N=3, kappa=0.12, tau=0.16', () => {
    const res = evaluateAccelerationComponents({
      modelId: 'helix-345-centripetal',
      parameterT: 1.0
    });

    expect(res.speed).toBeCloseTo(5.0, 6);
    expect(res.aTangential).toBeCloseTo(0.0, 6);
    expect(res.aNormal).toBeCloseTo(3.0, 6);
    expect(res.curvatureKappa).toBeCloseTo(0.12, 6);
    expect(res.torsionTau).toBeCloseTo(0.16, 6);
    expect(res.binormalLeakageAB).toBeCloseTo(0.0, 10);
  });

  it('evaluates planar-quadratic-circle (Thomas 13.5 Ex. 3) with a_T=2, a_N=4, tau=0 at t = 1.00', () => {
    const res = evaluateAccelerationComponents({
      modelId: 'planar-quadratic-circle',
      parameterT: 1.0
    });

    expect(res.speed).toBeCloseTo(2.0, 6);
    expect(res.aTangential).toBeCloseTo(2.0, 6);
    expect(res.aNormal).toBeCloseTo(4.0, 6);
    expect(res.curvatureKappa).toBeCloseTo(1.0, 6);
    expect(res.torsionTau).toBeCloseTo(0.0, 6);
  });

  it('evaluates parabolic-helix-climb with a_T=sqrt(2), a_N=sqrt(6), tau=1/6 at t = 1.00', () => {
    const res = evaluateAccelerationComponents({
      modelId: 'parabolic-helix-climb',
      parameterT: 1.0
    });

    expect(res.speed).toBeCloseTo(2 * Math.SQRT2, 6);
    expect(res.aTangential).toBeCloseTo(Math.SQRT2, 6);
    expect(res.aNormal).toBeCloseTo(Math.sqrt(6), 6);
    expect(res.torsionTau).toBeCloseTo(1 / 6, 6);
  });

  it('clamps parameterT to model bounds and rejects non-finite input', () => {
    const spec = getAccelerationModel('helix-345-centripetal');
    const clamped = evaluateAccelerationComponents({
      modelId: 'helix-345-centripetal',
      parameterT: 99
    });
    expect(clamped.parameterT).toBe(spec.maxT);

    expect(() =>
      evaluateAccelerationComponents({
        modelId: 'helix-345-centripetal',
        parameterT: Number.NaN
      })
    ).toThrow(/finite/);
  });
});
