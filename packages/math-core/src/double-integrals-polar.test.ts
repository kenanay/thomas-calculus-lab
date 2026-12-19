import {describe, expect, it} from 'vitest';
import {
  evaluateDoubleIntegralPolar,
  getDoublePolarModels
} from './double-integrals-polar';

describe('double-integrals-polar (Thomas 15.4)', () => {
  it('exposes 4 canonical polar models and converges rapidly with r dr dtheta', () => {
    const models = getDoublePolarModels();
    expect(models).toHaveLength(4);

    for (const model of models) {
      const res = evaluateDoubleIntegralPolar({
        modelId: model.id,
        nr: 8,
        nTheta: 16,
        includeJacobianR: true,
        rayAngleDeg: 45
      });

      const finest = res.convergenceRows[3]!;
      expect(finest.absErrorWithR).toBeLessThan(0.01);
      expect(finest.absErrorWithR).toBeLessThanOrEqual(
        res.convergenceRows[0]!.absErrorWithR + 1e-12
      );
      // Omitting r leaves a huge persistent error even at 32x64 resolution
      expect(finest.omitRError).toBeGreaterThan(0.2);
    }
  });

  it('computes exact disk Gaussian pi*(1 - e^-4) and proves outer sector is larger than inner sector', () => {
    const res = evaluateDoubleIntegralPolar({
      modelId: 'thomas-ex1-disk-gaussian',
      nr: 8,
      nTheta: 16,
      includeJacobianR: true,
      rayAngleDeg: 45
    });

    expect(res.exactIntegral).toBeCloseTo(Math.PI * (1 - Math.exp(-4)), 10);
    // With nr = 8 on [0, 2], r_inner_mid = 0.125, r_outer_mid = 1.875 -> ratio = 15
    expect(res.outerToInnerAreaRatio).toBeCloseTo(15, 8);
    expect(res.rayIntegralValue).toBeCloseTo(0.5 * (1 - Math.exp(-4)), 10);
  });

  it('computes exact upper-annulus paraboloid integral 21*pi/4', () => {
    const res = evaluateDoubleIntegralPolar({
      modelId: 'thomas-ex2-annulus-paraboloid',
      nr: 8,
      nTheta: 16,
      includeJacobianR: true,
      rayAngleDeg: 90
    });

    expect(res.exactIntegral).toBeCloseTo((21 * Math.PI) / 4, 10);
    expect(res.exactArea).toBeCloseTo((3 * Math.PI) / 2, 10);
    expect(res.rayIntegralValue).toBeCloseTo(5.25, 10);
    expect(res.polarSumWithR).toBeCloseTo(res.exactIntegral, 1);
  });

  it('computes exact cardioid area 3*pi/2 and exposes r=1+cos(theta) ray integral', () => {
    const res = evaluateDoubleIntegralPolar({
      modelId: 'thomas-ex3-cardioid-area',
      nr: 8,
      nTheta: 16,
      includeJacobianR: true,
      rayAngleDeg: 60
    });

    expect(res.exactIntegral).toBeCloseTo((3 * Math.PI) / 2, 10);
    // At theta = 60 deg: cos(60) = 0.5 -> rMax = 1.5 -> I(theta) = 0.5 * 1.5^2 = 1.125
    expect(res.rayRMax).toBeCloseTo(1.5, 10);
    expect(res.rayIntegralValue).toBeCloseTo(1.125, 10);
  });

  it('computes AI 2D isotropic Gaussian 2-sigma probability 1 - e^-2 and contrasts with omit-r trap', () => {
    const withR = evaluateDoubleIntegralPolar({
      modelId: 'ai-radial-gaussian-pdf',
      nr: 16,
      nTheta: 32,
      includeJacobianR: true,
      rayAngleDeg: 45
    });
    const withoutR = evaluateDoubleIntegralPolar({
      modelId: 'ai-radial-gaussian-pdf',
      nr: 16,
      nTheta: 32,
      includeJacobianR: false,
      rayAngleDeg: 45
    });

    expect(withR.exactIntegral).toBeCloseTo(1 - Math.exp(-2), 10);
    expect(withR.absError).toBeLessThan(0.002);
    expect(withoutR.polarSum).toBeGreaterThan(1.1); // Nonsensical >1 "probability" if r is omitted!
  });
});
