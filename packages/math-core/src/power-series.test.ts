import { describe, expect, it } from 'vitest';
import {
  POWER_SERIES_MODELS,
  buildPowerSeriesVisualGeometry,
  classifyPowerSeriesPoint,
  evaluateExactPowerSeriesTarget,
  evaluatePowerSeriesPolynomial,
  simulatePowerSeries,
} from './power-series';

describe('power-series (Thomas 10.7 Power Series)', () => {
  it('exposes all 4 canonical power series models with bilingual metadata', () => {
    expect(Object.keys(POWER_SERIES_MODELS)).toEqual([
      'geom-power-series',
      'ln-endpoint-asymmetry',
      'bessel-infinite-radius',
      'factorial-zero-radius',
    ]);
    expect(POWER_SERIES_MODELS['geom-power-series'].radiusR).toBe(1);
    expect(POWER_SERIES_MODELS['ln-endpoint-asymmetry'].intervalNotation).toBe('(-1, 1]');
    expect(POWER_SERIES_MODELS['bessel-infinite-radius'].radiusR).toBe('infinity');
    expect(POWER_SERIES_MODELS['factorial-zero-radius'].radiusR).toBe(0);
  });

  it('verifies Golden Case 1: Geometric Power Series ∑ x^n at x=0.5, N=8 with Term-by-Term Differentiation (Theorem 21) and Integration (Theorem 22)', () => {
    const res = simulatePowerSeries({
      modelId: 'geom-power-series',
      xValue: 0.5,
      degreeN: 8,
    });

    expect(res.pointStatus).toBe('convergent-absolutely');
    expect(res.isInsideOpenRadius).toBe(true);
    expect(res.isConvergentAtX).toBe(true);
    expect(res.steps).toHaveLength(9); // n = 0..8
    // P_8(0.5) = (1 - 0.5^9) / (1 - 0.5) = 1.99609375
    expect(res.partialSumAtN).toBeCloseTo(1.99609375, 6);
    expect(res.exactFx).toBeCloseTo(2.0, 6);
    expect(res.truncationErrorAtN).toBeCloseTo(0.00390625, 6);
    // Theorem 21 derivative: ∑_{n=1}^8 n (0.5)^(n-1) = 3.921875 vs 1/(1-0.5)^2 = 4.0
    expect(res.derivativePartialSumAtN).toBeCloseTo(3.921875, 6);
    expect(res.exactDerivativeFx).toBeCloseTo(4.0, 6);
    // Theorem 22 integral: ∑_{n=0}^8 0.5^(n+1)/(n+1) = 0.69296719 vs -ln(0.5) = ln 2 ≈ 0.693147
    expect(res.integralPartialSumAtN).toBeCloseTo(0.692967, 5);
    expect(res.exactIntegralFx).toBeCloseTo(Math.LN2, 6);
  });

  it('verifies Golden Case 2: Logarithmic Power Series ∑ (-1)^(n-1) x^n / n = ln(1+x) endpoint asymmetry (-1, 1]', () => {
    const inside = simulatePowerSeries({
      modelId: 'ln-endpoint-asymmetry',
      xValue: 0.5,
      degreeN: 8,
    });
    expect(inside.pointStatus).toBe('convergent-absolutely');
    expect(inside.partialSumAtN).toBeCloseTo(0.4053158, 5);
    expect(inside.exactFx).toBeCloseTo(Math.log(1.5), 6);

    const rightEnd = simulatePowerSeries({
      modelId: 'ln-endpoint-asymmetry',
      xValue: 1.0,
      degreeN: 10,
    });
    expect(rightEnd.pointStatus).toBe('convergent-conditionally');
    expect(rightEnd.isConvergentAtX).toBe(true);
    expect(rightEnd.exactFx).toBeCloseTo(Math.LN2, 6);
    // Derivative series ∑ (-1)^(n-1) loses convergence at x = 1!
    expect(rightEnd.exactDerivativeFx).toBeNull();

    const leftEnd = classifyPowerSeriesPoint('ln-endpoint-asymmetry', -1.0);
    expect(leftEnd.pointStatus).toBe('divergent');
    expect(leftEnd.isConvergentAtX).toBe(false);
    expect(evaluateExactPowerSeriesTarget('ln-endpoint-asymmetry', -1.0).exactFx).toBeNull();
  });

  it('verifies Bessel J_0(x) infinite radius (R = ∞) and Factorial series zero radius (R = 0)', () => {
    const bessel = simulatePowerSeries({
      modelId: 'bessel-infinite-radius',
      xValue: 1.0,
      degreeN: 6,
    });
    expect(bessel.radiusR).toBe('infinity');
    expect(bessel.pointStatus).toBe('convergent-absolutely');
    expect(bessel.exactFx).not.toBeNull();
    expect(bessel.truncationErrorAtN!).toBeLessThan(1e-6);

    const factNonZero = simulatePowerSeries({
      modelId: 'factorial-zero-radius',
      xValue: 0.25,
      degreeN: 10,
    });
    expect(factNonZero.radiusR).toBe(0);
    expect(factNonZero.pointStatus).toBe('divergent');
    expect(factNonZero.isConvergentAtX).toBe(false);
    expect(factNonZero.exactFx).toBeNull();

    const factAtOrigin = simulatePowerSeries({
      modelId: 'factorial-zero-radius',
      xValue: 0.0,
      degreeN: 8,
    });
    expect(factAtOrigin.pointStatus).toBe('convergent-absolutely');
    expect(factAtOrigin.isConvergentAtX).toBe(true);
    expect(factAtOrigin.exactFx).toBe(1);
    expect(factAtOrigin.partialSumAtN).toBe(1);
  });

  it('clamps non-finite and out-of-range inputs and builds SVG geometry', () => {
    const res = simulatePowerSeries({
      modelId: 'geom-power-series',
      xValue: Number.NaN,
      degreeN: 99,
    });
    expect(res.xValue).toBe(-1.3);
    expect(res.degreeN).toBe(16);
    expect(evaluatePowerSeriesPolynomial('geom-power-series', 2, 0.5)).toBeCloseTo(
      1.75,
      6
    );

    const geom = buildPowerSeriesVisualGeometry(res);
    expect(geom.width).toBe(640);
    expect(geom.height).toBe(280);
    expect(geom.samples.length).toBeGreaterThan(30);
    expect(geom.polyCurvePathD).toContain('M');
    expect(geom.exactCurvePathD).toContain('M');
    expect(geom.convergenceBandRightX).toBeGreaterThan(geom.convergenceBandLeftX);
  });
});
