import {describe, expect, it} from 'vitest';
import {
  evaluateDoubleGeneralSliceArea,
  evaluateDoubleIntegralGeneral,
  getDoubleGeneralModels
} from './double-integrals-general';

describe('double-integrals-general (Thomas 15.2)', () => {
  it('exposes 4 canonical general-region models with Fubini Type I & Type II agreement', () => {
    const models = getDoubleGeneralModels();
    expect(models).toHaveLength(4);

    for (const model of models) {
      const res = evaluateDoubleIntegralGeneral({
        modelId: model.id,
        gridN: 8,
        order: 'dy-dx',
        maskRule: 'midpoint-mask',
        sliceFraction: 0.5
      });

      expect(res.fubiniDyDxExact).toBeCloseTo(model.exactIntegral, 5);
      expect(res.fubiniDxDyExact).toBeCloseTo(model.exactIntegral, 5);
      expect(res.fubiniDiff).toBeLessThan(1e-5);
    }
  });

  it('matches exact prism volume 16/3 and brackets it with inner/outer masks', () => {
    const strictRes = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex1-prism-triangle',
      gridN: 8,
      order: 'dy-dx',
      maskRule: 'strict-inside',
      sliceFraction: 0.5
    });
    const midRes = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex1-prism-triangle',
      gridN: 8,
      order: 'dy-dx',
      maskRule: 'midpoint-mask',
      sliceFraction: 0.5
    });
    const outerRes = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex1-prism-triangle',
      gridN: 8,
      order: 'dy-dx',
      maskRule: 'any-overlap',
      sliceFraction: 0.5
    });

    expect(midRes.exactIntegral).toBeCloseTo(16 / 3, 10);
    expect(midRes.exactArea).toBeCloseTo(2, 10);
    expect(strictRes.riemannSum).toBeLessThan(midRes.exactIntegral);
    expect(outerRes.riemannSum).toBeGreaterThan(midRes.exactIntegral);
    expect(strictRes.includedTiles).toBeLessThan(midRes.includedTiles);
    expect(midRes.includedTiles).toBeLessThanOrEqual(outerRes.includedTiles);
    // At x = 1, A(1) = 6 - 4 + 0.5 = 2.5
    expect(midRes.sliceCoord).toBeCloseTo(1, 10);
    expect(midRes.sliceInnerMin).toBeCloseTo(0, 10);
    expect(midRes.sliceInnerMax).toBeCloseTo(1, 10);
    expect(midRes.sliceAreaValue).toBeCloseTo(2.5, 10);
  });

  it('computes exact parabola-line region integral 13/60 and area 1/6', () => {
    const resI = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex2-parabola-line',
      gridN: 16,
      order: 'dy-dx',
      maskRule: 'midpoint-mask',
      sliceFraction: 0.5
    });
    const resII = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex2-parabola-line',
      gridN: 16,
      order: 'dx-dy',
      maskRule: 'midpoint-mask',
      sliceFraction: 0.25
    });

    expect(resI.exactIntegral).toBeCloseTo(13 / 60, 10);
    expect(resI.exactArea).toBeCloseTo(1 / 6, 10);
    // At x = 0.5: y in [0.25, 0.5], A(0.5) = 2(0.25) - 0.125 - 0.0625 = 0.3125
    expect(resI.sliceInnerMin).toBeCloseTo(0.25, 10);
    expect(resI.sliceInnerMax).toBeCloseTo(0.5, 10);
    expect(resI.sliceAreaValue).toBeCloseTo(0.3125, 10);
    // At y = 0.25: x in [0.25, 0.5], B(0.25) = 0.125 + 2(0.125) - 2.5(0.0625) = 0.21875
    expect(resII.sliceInnerMin).toBeCloseTo(0.25, 10);
    expect(resII.sliceInnerMax).toBeCloseTo(0.5, 10);
    expect(resII.sliceAreaValue).toBeCloseTo(0.21875, 10);
  });

  it('flags non-elementary inner integral for sin(x^2) in dx-dy order and solves cleanly in dy-dx', () => {
    const resDyDx = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex4-order-reversal',
      gridN: 12,
      order: 'dy-dx',
      maskRule: 'midpoint-mask',
      sliceFraction: 0.5
    });
    const resDxDy = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex4-order-reversal',
      gridN: 12,
      order: 'dx-dy',
      maskRule: 'midpoint-mask',
      sliceFraction: 0.5
    });

    expect(resDyDx.nonElementaryActiveOrder).toBe(false);
    expect(resDxDy.nonElementaryActiveOrder).toBe(true);
    expect(resDyDx.exactIntegral).toBeCloseTo((1 - Math.cos(1)) / 2, 10);
    expect(evaluateDoubleGeneralSliceArea('thomas-ex4-order-reversal', 'dy-dx', 0.5)).toBeCloseTo(
      0.5 * Math.sin(0.25),
      10
    );
    expect(resDxDy.fubiniDiff).toBeLessThan(1e-6);
  });

  it('verifies AI irregular-domain probability 1/3 and convergence as grid refines', () => {
    const res = evaluateDoubleIntegralGeneral({
      modelId: 'ai-irregular-simplex-prob',
      gridN: 8,
      order: 'dy-dx',
      maskRule: 'midpoint-mask',
      sliceFraction: 0.5
    });

    expect(res.exactIntegral).toBeCloseTo(1 / 3, 10);
    expect(res.exactArea).toBeCloseTo(2 / 3, 10);
    expect(res.averageValue).toBeCloseTo(0.5, 10);
    // At x = 0.5: A(0.5) = 2(0.5)(1 - 0.25)^2 = 0.5625
    expect(res.sliceAreaValue).toBeCloseTo(0.5625, 10);

    const rows = res.convergenceRows;
    expect(rows).toHaveLength(4);
    expect(rows[3]!.absError).toBeLessThan(rows[0]!.absError);
    expect(rows[3]!.strictInsideSum).toBeLessThan(res.exactIntegral);
    expect(rows[3]!.anyOverlapSum).toBeGreaterThan(res.exactIntegral);
  });
});
