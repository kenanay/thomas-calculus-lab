import {describe, expect, it} from 'vitest';
import {
  evaluateAreaDoubleIntegration,
  getAreaDoubleModels
} from './area-double-integration';

describe('area-double-integration (Thomas 15.3)', () => {
  it('provides 4 canonical models with exact Type I and Type II area agreement', () => {
    const models = getAreaDoubleModels();
    expect(models).toHaveLength(4);

    for (const model of models) {
      const res = evaluateAreaDoubleIntegration({
        modelId: model.id,
        gridN: 12,
        order: model.recommendedOrder,
        fillMode: 'midpoint',
        stripFraction: 0.5
      });

      expect(res.typeIAreaNumeric).toBeCloseTo(model.exactArea, 3);
      expect(res.typeIIAreaNumeric).toBeCloseTo(model.exactArea, 3);
      expect(res.orderDiff).toBeLessThan(1e-3);
      expect(res.innerArea).toBeLessThanOrEqual(model.exactArea + 1e-9);
      expect(res.outerArea).toBeGreaterThanOrEqual(model.exactArea - 1e-9);
    }
  });

  it('computes parabolic lens exact area 8/3 and flags split in dx-dy order', () => {
    const resDyDx = evaluateAreaDoubleIntegration({
      modelId: 'thomas-ex1-parabola-lens',
      gridN: 12,
      order: 'dy-dx',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });
    const resDxDy = evaluateAreaDoubleIntegration({
      modelId: 'thomas-ex1-parabola-lens',
      gridN: 12,
      order: 'dx-dy',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });

    expect(resDyDx.exactArea).toBeCloseTo(8 / 3, 10);
    expect(resDyDx.exactUniformDensity).toBeCloseTo(3 / 8, 10);
    expect(resDyDx.splitRequiredActiveOrder).toBe(false);
    expect(resDxDy.splitRequiredActiveOrder).toBe(true);
    // At x = 0: y in [0, 2], strip length = 2
    expect(resDyDx.stripCoord).toBeCloseTo(0, 10);
    expect(resDyDx.stripLength).toBeCloseTo(2, 10);
  });

  it('computes Thomas Example 2 horizontal-strip area 9/2 and flags split in dy-dx order', () => {
    const resDxDy = evaluateAreaDoubleIntegration({
      modelId: 'thomas-ex2-horizontal-strip',
      gridN: 12,
      order: 'dx-dy',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });
    const resDyDx = evaluateAreaDoubleIntegration({
      modelId: 'thomas-ex2-horizontal-strip',
      gridN: 12,
      order: 'dy-dx',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });

    expect(resDxDy.exactArea).toBeCloseTo(4.5, 10);
    expect(resDxDy.companionAverageExact).toBeCloseTo(0.5, 10);
    expect(resDxDy.splitRequiredActiveOrder).toBe(false);
    expect(resDyDx.splitRequiredActiveOrder).toBe(true);
    // At y = 0.5: x in [0.25, 2.5], strip length = 2.25
    expect(resDxDy.stripCoord).toBeCloseTo(0.5, 10);
    expect(resDxDy.stripMin).toBeCloseTo(0.25, 10);
    expect(resDxDy.stripMax).toBeCloseTo(2.5, 10);
    expect(resDxDy.stripLength).toBeCloseTo(2.25, 10);
  });

  it('computes sine arch exact area 2 and quarter-ellipse AI normalization density 2/pi', () => {
    const sineRes = evaluateAreaDoubleIntegration({
      modelId: 'thomas-ex3-sine-arch',
      gridN: 16,
      order: 'dy-dx',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });
    const aiRes = evaluateAreaDoubleIntegration({
      modelId: 'ai-area-normalization-ellipse',
      gridN: 16,
      order: 'dy-dx',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });

    expect(sineRes.exactArea).toBeCloseTo(2, 10);
    expect(sineRes.stripLength).toBeCloseTo(1, 10);
    expect(aiRes.exactArea).toBeCloseTo(Math.PI / 2, 10);
    expect(aiRes.exactUniformDensity).toBeCloseTo(2 / Math.PI, 10);
    expect(aiRes.companionAverageExact).toBeCloseTo(8 / (3 * Math.PI), 10);
  });

  it('tightens inner/outer area bracket monotonically as grid refines from 4x4 to 32x32', () => {
    const res = evaluateAreaDoubleIntegration({
      modelId: 'ai-area-normalization-ellipse',
      gridN: 16,
      order: 'dy-dx',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });
    const rows = res.convergenceRows;
    expect(rows).toHaveLength(4);
    expect(rows[3]!.bracketWidth).toBeLessThan(rows[2]!.bracketWidth);
    expect(rows[2]!.bracketWidth).toBeLessThan(rows[1]!.bracketWidth);
    expect(rows[1]!.bracketWidth).toBeLessThan(rows[0]!.bracketWidth);
    expect(rows[3]!.innerArea).toBeLessThan(res.exactArea);
    expect(rows[3]!.outerArea).toBeGreaterThan(res.exactArea);
  });
});
