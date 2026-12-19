import { describe, expect, it } from 'vitest';
import {
  evaluateLagrangeMultiplier,
  getLagrangeModel,
  listLagrangeModels
} from './lagrange-multipliers';

describe('lagrange-multipliers pure math engine (Thomas 14.8)', () => {
  it('lists 4 canonical Lagrange multiplier models', () => {
    const models = listLagrangeModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'thomas-ex1-hyperbola-ellipse',
      'thomas-ex2-circle-linear',
      'thomas-quadratic-circle',
      'ai-ridge-l2-constraint'
    ]);
  });

  it('reproduces Thomas §14.8 Example 1 max (2, 1) with f = 2, λ = 2 and min (-2, 1) with f = -2, λ = -2', () => {
    const maxRes = evaluateLagrangeMultiplier({
      modelId: 'thomas-ex1-hyperbola-ellipse',
      angleDeg: 45
    });
    expect(maxRes.x).toBeCloseTo(2.0, 10);
    expect(maxRes.y).toBeCloseTo(1.0, 10);
    expect(maxRes.fVal).toBeCloseTo(2.0, 10);
    expect(maxRes.gResidual).toBeCloseTo(0, 12);
    expect(maxRes.effectiveLambda).toBeCloseTo(2.0, 10);
    expect(maxRes.collinearityCross).toBeCloseTo(0, 10);
    expect(maxRes.isStationary).toBe(true);

    const minRes = evaluateLagrangeMultiplier({
      modelId: 'thomas-ex1-hyperbola-ellipse',
      angleDeg: 135
    });
    expect(minRes.fVal).toBeCloseTo(-2.0, 10);
    expect(minRes.effectiveLambda).toBeCloseTo(-2.0, 10);
    expect(minRes.isStationary).toBe(true);
  });

  it('shows non-collinear gradients away from optima on ellipse (θ = 0°)', () => {
    const nonOpt = evaluateLagrangeMultiplier({
      modelId: 'thomas-ex1-hyperbola-ellipse',
      angleDeg: 0
    });
    expect(nonOpt.isStationary).toBe(false);
    expect(Math.abs(nonOpt.collinearityCross)).toBeGreaterThan(1.0);
    expect(nonOpt.angleBetweenGradsDeg).toBeCloseTo(90, 6);
  });

  it('solves 3x + 4y on x^2 + y^2 = 25 with exact max 25 (λ = 0.5) and quadratic eigenvalues on circle', () => {
    const specLin = getLagrangeModel('thomas-ex2-circle-linear');
    const linMax = evaluateLagrangeMultiplier({
      modelId: specLin.id,
      angleDeg: specLin.defaultAngleDeg
    });
    expect(linMax.x).toBeCloseTo(3.0, 8);
    expect(linMax.y).toBeCloseTo(4.0, 8);
    expect(linMax.fVal).toBeCloseTo(25.0, 8);
    expect(linMax.effectiveLambda).toBeCloseTo(0.5, 8);
    expect(linMax.isStationary).toBe(true);

    const quadMax = evaluateLagrangeMultiplier({
      modelId: 'thomas-quadratic-circle',
      angleDeg: 90
    });
    expect(quadMax.fVal).toBeCloseTo(8.0, 10);
    expect(quadMax.effectiveLambda).toBeCloseTo(2.0, 10);
  });

  it('solves AI Ridge L2 constrained minimum with exact collinearity and negative λ (positive L2 penalty μ = -λ)', () => {
    const specRidge = getLagrangeModel('ai-ridge-l2-constraint');
    const res = evaluateLagrangeMultiplier({
      modelId: specRidge.id,
      angleDeg: specRidge.defaultAngleDeg
    });
    expect(res.gResidual).toBeCloseTo(0, 10);
    expect(res.collinearityCross).toBeCloseTo(0, 8);
    expect(res.isStationary).toBe(true);
    expect(res.effectiveLambda).toBeLessThan(0);
    expect(res.angleBetweenGradsDeg).toBeCloseTo(180, 6);
  });
});
