import { describe, expect, it } from 'vitest';
import {
  evaluateTaylor2D,
  getTaylor2DModel,
  listTaylor2DModels
} from './taylor-two-variables';

describe('taylor-two-variables pure math engine (Thomas 14.9)', () => {
  it('lists 4 canonical 2D Taylor models', () => {
    const models = listTaylor2DModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'thomas-ex1-exp-cos',
      'thomas-ex2-rational-inv',
      'thomas-trig-wave',
      'ai-logistic-hessian-bowl'
    ]);
  });

  it('computes exact T1, T2 and cubic error shrinkage for e^x cos(y) at (0, 0) + (0.4, 0.2)', () => {
    const res = evaluateTaylor2D({
      modelId: 'thomas-ex1-exp-cos',
      x0: 0,
      y0: 0,
      h: 0.4,
      k: 0.2
    });

    expect(res.t1Val).toBeCloseTo(1.4, 10);
    expect(res.t2Val).toBeCloseTo(1.46, 10);
    expect(res.trueVal).toBeCloseTo(Math.exp(0.4) * Math.cos(0.2), 10);
    expect(res.absErr2).toBeLessThan(res.absErr1 * 0.05);
    expect(res.finiteDiffHessianError).toBeLessThan(1e-4);

    // Halving step cuts |E2| cubically (~8x asymptotically as s -> 0)
    const rFull = res.scaleRows[0]!;
    const rHalf = res.scaleRows[1]!;
    const rQuarter = res.scaleRows[2]!;
    expect(rFull.absErr2 / rHalf.absErr2).toBeGreaterThan(6.5);
    expect(rHalf.absErr2 / rQuarter.absErr2).toBeGreaterThan(7.2);
  });

  it('reproduces geometric series T1 = 1.3 and T2 = 1.39 for 1/(1 - x - y) at (0, 0) + (0.2, 0.1)', () => {
    const res = evaluateTaylor2D({
      modelId: 'thomas-ex2-rational-inv',
      x0: 0,
      y0: 0,
      h: 0.2,
      k: 0.1
    });

    expect(res.t1Val).toBeCloseTo(1.3, 10);
    expect(res.t2Val).toBeCloseTo(1.39, 10);
    expect(res.trueVal).toBeCloseTo(1 / 0.7, 10);
    expect(res.absErr2).toBeLessThan(res.absErr1);
  });

  it('verifies mixed partial f_xy = +1 contribution on sin(x+y) + cos(x-y)', () => {
    const res = evaluateTaylor2D({
      modelId: 'thomas-trig-wave',
      x0: 0,
      y0: 0,
      h: 0.3,
      k: -0.2
    });

    expect(res.fxx).toBeCloseTo(-1, 10);
    expect(res.fxy).toBeCloseTo(1, 10);
    expect(res.fyy).toBeCloseTo(-1, 10);
    expect(res.t1Val).toBeCloseTo(1.1, 10);
    // quadraticTerm = -0.5 * (0.3 - (-0.2))^2 = -0.125 -> T2 = 0.975
    expect(res.t2Val).toBeCloseTo(0.975, 10);
    expect(res.absErr2).toBeLessThan(res.absErr1 * 0.02);
  });

  it('computes positive-definite Hessian and exact 2D Newton step for AI Logistic Hessian Bowl', () => {
    const spec = getTaylor2DModel('ai-logistic-hessian-bowl');
    const res = evaluateTaylor2D({
      modelId: spec.id,
      x0: spec.defaultX0,
      y0: spec.defaultY0,
      h: spec.defaultH,
      k: spec.defaultK
    });

    expect(res.hessianDet).toBeGreaterThan(2.0);
    expect(res.newtonStep).not.toBeNull();
    expect(res.finiteDiffHessianError).toBeLessThan(1e-4);

    // Evaluating true loss after taking the Newton step must strictly reduce f
    const [nx, ny] = res.newtonStep!;
    const afterNewton = evaluateTaylor2D({
      modelId: spec.id,
      x0: spec.defaultX0 + nx,
      y0: spec.defaultY0 + ny,
      h: 0,
      k: 0
    });
    expect(afterNewton.z0).toBeLessThan(res.z0);
  });
});
