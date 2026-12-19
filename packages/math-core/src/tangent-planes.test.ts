import { describe, expect, it } from 'vitest';
import {
  evaluateTangentPlane,
  getTangentPlaneModel,
  listTangentPlaneModels
} from './tangent-planes';

describe('tangent-planes pure math engine (Thomas 14.6)', () => {
  it('lists 4 canonical tangent plane and differential models', () => {
    const models = listTangentPlaneModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'thomas-paraboloid-linearization',
      'thomas-ex3-quadratic-surface',
      'saddle-tangent-plane',
      'softplus-loss-linearization'
    ]);
  });

  it('computes exact golden values for Paraboloid at (1, 2) with (dx, dy) = (0.2, 0.1)', () => {
    const res = evaluateTangentPlane({
      modelId: 'thomas-paraboloid-linearization',
      x0: 1.0,
      y0: 2.0,
      dx: 0.2,
      dy: 0.1
    });

    expect(res.z0).toBeCloseTo(5.0, 10);
    expect(res.fx).toBeCloseTo(2.0, 10);
    expect(res.fy).toBeCloseTo(4.0, 10);
    expect(res.normalUp).toEqual([-2, -4, 1]);
    expect(res.differentialDz).toBeCloseTo(0.8, 10);
    expect(res.linearApproxZ).toBeCloseTo(5.8, 10);
    expect(res.trueZ).toBeCloseTo(5.85, 10);
    expect(res.trueDeltaZ).toBeCloseTo(0.85, 10);
    expect(res.approxError).toBeCloseTo(0.05, 10);
    expect(res.absError).toBeLessThanOrEqual(res.thomasErrorBound + 1e-12);
    expect(res.finiteDiffFxError).toBeLessThan(1e-8);
    expect(res.finiteDiffFyError).toBeLessThan(1e-8);
  });

  it('reproduces Thomas §14.6 Example 3 linearization L(x, y) = 4x - y - 2 at (3, 2)', () => {
    const res = evaluateTangentPlane({
      modelId: 'thomas-ex3-quadratic-surface',
      x0: 3.0,
      y0: 2.0,
      dx: 0.1,
      dy: -0.2
    });

    expect(res.z0).toBeCloseTo(8.0, 10);
    expect(res.fx).toBeCloseTo(4.0, 10);
    expect(res.fy).toBeCloseTo(-1.0, 10);
    expect(res.planeConstantD).toBeCloseTo(-2.0, 10);
    expect(res.differentialDz).toBeCloseTo(0.6, 10);
    expect(res.linearApproxZ).toBeCloseTo(8.6, 10);
    expect(res.trueZ).toBeCloseTo(8.65, 10);
    expect(res.approxError).toBeCloseTo(0.05, 10);
    expect(res.absError).toBeLessThanOrEqual(res.thomasErrorBound + 1e-12);
  });

  it('shows sign-changing error on Saddle surface and verifies zero error along dx = dy', () => {
    const res = evaluateTangentPlane({
      modelId: 'saddle-tangent-plane',
      x0: 1.5,
      y0: 1.0,
      dx: 0.3,
      dy: 0.1
    });
    expect(res.z0).toBeCloseTo(1.25, 10);
    expect(res.differentialDz).toBeCloseTo(0.7, 10);
    expect(res.trueDeltaZ).toBeCloseTo(0.78, 10);
    expect(res.approxError).toBeCloseTo(0.08, 10);

    const diag = evaluateTangentPlane({
      modelId: 'saddle-tangent-plane',
      x0: 1.5,
      y0: 1.0,
      dx: 0.25,
      dy: 0.25
    });
    expect(diag.approxError).toBeCloseTo(0, 12);
  });

  it('verifies quadratic error shrinkage and Thomas upper bound for Softplus AI Loss', () => {
    const spec = getTangentPlaneModel('softplus-loss-linearization');
    const res = evaluateTangentPlane({
      modelId: spec.id,
      x0: spec.defaultX0,
      y0: spec.defaultY0,
      dx: spec.defaultDx,
      dy: spec.defaultDy
    });

    expect(res.finiteDiffFxError).toBeLessThan(1e-8);
    expect(res.finiteDiffFyError).toBeLessThan(1e-8);
    expect(res.absError).toBeLessThanOrEqual(res.thomasErrorBound + 1e-12);
    expect(res.stepRows).toHaveLength(4);
    // Error/step ratio shrinks linearly with scale -> 0 as (dx, dy) -> (0, 0)
    expect(res.stepRows[3]!.errorOverStep).toBeLessThan(
      res.stepRows[0]!.errorOverStep * 0.15
    );
  });
});
