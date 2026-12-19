import { describe, expect, it } from 'vitest';
import {
  evaluateMultivariableExtrema,
  listMultivariableExtremaModels
} from './multivariable-extrema';

describe('multivariable-extrema pure math engine (Thomas 14.7)', () => {
  it('lists 4 canonical extreme value and saddle point models', () => {
    const models = listMultivariableExtremaModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'thomas-cubic-min-and-saddle',
      'thomas-ex3-elliptic-max',
      'ai-double-well-saddle',
      'quartic-inconclusive-bowl'
    ]);
  });

  it('classifies both local minimum (1, 1) and saddle (0, 0) on f(x, y) = x^3 + y^3 - 3xy', () => {
    const minRes = evaluateMultivariableExtrema({
      modelId: 'thomas-cubic-min-and-saddle',
      x: 1.0,
      y: 1.0
    });
    expect(minRes.z).toBeCloseTo(-1.0, 10);
    expect(minRes.gradNorm).toBeCloseTo(0, 10);
    expect(minRes.discriminantD).toBeCloseTo(27.0, 10);
    expect(minRes.lambdaMax).toBeCloseTo(9.0, 10);
    expect(minRes.lambdaMin).toBeCloseTo(3.0, 10);
    expect(minRes.classification).toBe('local-min');
    expect(minRes.finiteDiffHessianError).toBeLessThan(1e-4);

    const saddleRes = evaluateMultivariableExtrema({
      modelId: 'thomas-cubic-min-and-saddle',
      x: 0.0,
      y: 0.0
    });
    expect(saddleRes.z).toBeCloseTo(0.0, 10);
    expect(saddleRes.discriminantD).toBeCloseTo(-9.0, 10);
    expect(saddleRes.lambdaMax).toBeCloseTo(3.0, 10);
    expect(saddleRes.lambdaMin).toBeCloseTo(-3.0, 10);
    expect(saddleRes.classification).toBe('saddle');
  });

  it('reproduces Thomas §14.7 Example 3 local maximum at (-2, -2) with z = 8 and D = 3', () => {
    const res = evaluateMultivariableExtrema({
      modelId: 'thomas-ex3-elliptic-max',
      x: -2.0,
      y: -2.0
    });
    expect(res.z).toBeCloseTo(8.0, 10);
    expect(res.gradNorm).toBeCloseTo(0, 10);
    expect(res.fxx).toBeCloseTo(-2.0, 10);
    expect(res.discriminantD).toBeCloseTo(3.0, 10);
    expect(res.lambdaMax).toBeCloseTo(-1.0, 10);
    expect(res.lambdaMin).toBeCloseTo(-3.0, 10);
    expect(res.classification).toBe('local-max');
  });

  it('classifies AI Double-Well saddle at (0, 0) and two symmetric minima at (±1, 0)', () => {
    const saddle = evaluateMultivariableExtrema({
      modelId: 'ai-double-well-saddle',
      x: 0.0,
      y: 0.0
    });
    expect(saddle.classification).toBe('saddle');
    expect(saddle.discriminantD).toBeCloseTo(-1.0, 10);
    expect(saddle.lambdaMin).toBeCloseTo(-1.0, 10);
    expect(saddle.criticalPointTable).toHaveLength(3);

    const rightMin = evaluateMultivariableExtrema({
      modelId: 'ai-double-well-saddle',
      x: 1.0,
      y: 0.0
    });
    expect(rightMin.classification).toBe('local-min');
    expect(rightMin.z).toBeCloseTo(-0.25, 10);
    expect(rightMin.discriminantD).toBeCloseTo(2.0, 10);
  });

  it('flags D = 0 as inconclusive for quartic bowl f(x, y) = x^4 + y^4 at (0, 0) and non-critical away from origin', () => {
    const deg = evaluateMultivariableExtrema({
      modelId: 'quartic-inconclusive-bowl',
      x: 0.0,
      y: 0.0
    });
    expect(deg.isCriticalPoint).toBe(true);
    expect(deg.discriminantD).toBeCloseTo(0, 12);
    expect(deg.classification).toBe('inconclusive');

    const off = evaluateMultivariableExtrema({
      modelId: 'quartic-inconclusive-bowl',
      x: 0.5,
      y: 0.5
    });
    expect(off.isCriticalPoint).toBe(false);
    expect(off.classification).toBe('not-critical');
  });
});
