import { describe, expect, it } from 'vitest';
import {
  evaluateMultivariableFunction,
  getMultivariableModel,
  listMultivariableModels
} from './multivariable-functions';

describe('multivariable-functions math-core (Thomas 14.1)', () => {
  it('lists all 4 canonical Thomas 14.1 multivariable function models', () => {
    const models = listMultivariableModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'thomas-paraboloid-dome',
      'hemisphere-domain-disk',
      'hyperbolic-saddle-loss',
      'logarithmic-open-halfplane'
    ]);
  });

  it('evaluates Thomas Example 4 paraboloid dome f(x,y) = 100 - x^2 - y^2 at (3, 4)', () => {
    const res = evaluateMultivariableFunction({
      modelId: 'thomas-paraboloid-dome',
      x: 3,
      y: 4
    });

    expect(res.inDomain).toBe(true);
    expect(res.pointStatus).toBe('interior');
    expect(res.zValue).toBeCloseTo(75.0, 8);
    expect(res.radius).toBeCloseTo(5.0, 8);
    expect(res.levelCurveRadius).toBeCloseTo(5.0, 8);
  });

  it('distinguishes interior, included boundary, and exterior points on closed disk hemisphere', () => {
    const interior = evaluateMultivariableFunction({
      modelId: 'hemisphere-domain-disk',
      x: 3,
      y: 0
    });
    expect(interior.inDomain).toBe(true);
    expect(interior.pointStatus).toBe('interior');
    expect(interior.zValue).toBeCloseTo(4.0, 8);
    expect(interior.boundaryMargin).toBeCloseTo(2.0, 8);

    const boundary = evaluateMultivariableFunction({
      modelId: 'hemisphere-domain-disk',
      x: 3,
      y: 4
    });
    expect(boundary.inDomain).toBe(true);
    expect(boundary.pointStatus).toBe('boundary');
    expect(boundary.zValue).toBeCloseTo(0.0, 8);
    expect(boundary.boundaryMargin).toBeCloseTo(0.0, 8);

    const outside = evaluateMultivariableFunction({
      modelId: 'hemisphere-domain-disk',
      x: 4,
      y: 4
    });
    expect(outside.inDomain).toBe(false);
    expect(outside.pointStatus).toBe('outside');
    expect(outside.zValue).toBeNull();
  });

  it('evaluates hyperbolic saddle f(x,y) = x^2 - y^2 across positive, zero-asymptote, and negative contours', () => {
    const pos = evaluateMultivariableFunction({
      modelId: 'hyperbolic-saddle-loss',
      x: 2,
      y: 1
    });
    expect(pos.zValue).toBeCloseTo(3.0, 8);

    const diag = evaluateMultivariableFunction({
      modelId: 'hyperbolic-saddle-loss',
      x: 2,
      y: 2
    });
    expect(diag.zValue).toBeCloseTo(0.0, 8);

    const neg = evaluateMultivariableFunction({
      modelId: 'hyperbolic-saddle-loss',
      x: 1,
      y: 3
    });
    expect(neg.zValue).toBeCloseTo(-8.0, 8);
  });

  it('excludes boundary circle r = 2 on open exterior domain f(x,y) = ln(x^2 + y^2 - 4)', () => {
    const interior = evaluateMultivariableFunction({
      modelId: 'logarithmic-open-halfplane',
      x: 3,
      y: 0
    });
    expect(interior.inDomain).toBe(true);
    expect(interior.pointStatus).toBe('interior');
    expect(interior.zValue).toBeCloseTo(Math.log(5), 8);
    expect(interior.boundaryMargin).toBeCloseTo(1.0, 8);

    const excludedBoundary = evaluateMultivariableFunction({
      modelId: 'logarithmic-open-halfplane',
      x: 2,
      y: 0
    });
    expect(excludedBoundary.inDomain).toBe(false);
    expect(excludedBoundary.pointStatus).toBe('boundary');
    expect(excludedBoundary.zValue).toBeNull();

    const outside = evaluateMultivariableFunction({
      modelId: 'logarithmic-open-halfplane',
      x: 1,
      y: 1
    });
    expect(outside.inDomain).toBe(false);
    expect(outside.pointStatus).toBe('outside');
    expect(outside.zValue).toBeNull();
  });

  it('clamps coordinates to model bounds and rejects non-finite inputs', () => {
    const spec = getMultivariableModel('thomas-paraboloid-dome');
    const clamped = evaluateMultivariableFunction({
      modelId: 'thomas-paraboloid-dome',
      x: 99,
      y: -99
    });
    expect(clamped.x).toBe(spec.maxCoord);
    expect(clamped.y).toBe(spec.minCoord);

    expect(() =>
      evaluateMultivariableFunction({
        modelId: 'thomas-paraboloid-dome',
        x: Number.NaN,
        y: 1
      })
    ).toThrow(/finite/);
  });
});
