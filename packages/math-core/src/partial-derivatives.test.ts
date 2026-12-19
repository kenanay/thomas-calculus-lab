import { describe, expect, it } from 'vitest';
import {
  evaluatePartialDerivatives,
  getPartialDerivativeModel,
  listPartialDerivativeModels
} from './partial-derivatives';

describe('partial-derivatives math-core (Thomas 14.3)', () => {
  it('lists all 4 canonical Thomas 14.3 partial derivative models', () => {
    const models = listPartialDerivativeModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'thomas-cubic-paraboloid',
      'harmonic-laplace-wave',
      'gaussian-hill-saddle',
      'neural-mse-loss-surface'
    ]);
  });

  it('evaluates Thomas Example 1 at (1, 2) and textbook point (4, -5) with Clairaut symmetry', () => {
    const def = evaluatePartialDerivatives({
      modelId: 'thomas-cubic-paraboloid',
      x: 1,
      y: 2
    });
    expect(def.z).toBeCloseTo(8.0, 8);
    expect(def.fx).toBeCloseTo(8.0, 8);
    expect(def.fy).toBeCloseTo(4.0, 8);
    expect(def.fx).toBeCloseTo(def.fxNumeric, 6);
    expect(def.fy).toBeCloseTo(def.fyNumeric, 6);
    expect(def.fxy).toBe(3);
    expect(def.fyx).toBe(3);
    expect(def.clairautResidual).toBe(0);
    expect(def.laplacian).toBe(2);

    const ex1 = evaluatePartialDerivatives({
      modelId: 'thomas-cubic-paraboloid',
      x: 4,
      y: -5
    });
    expect(ex1.fx).toBeCloseTo(-7.0, 8);
    expect(ex1.fy).toBeCloseTo(13.0, 8);
  });

  it('verifies Laplace equation f_xx + f_yy = 0 on harmonic e^x cos(y)', () => {
    const res = evaluatePartialDerivatives({
      modelId: 'harmonic-laplace-wave',
      x: 0.5,
      y: 1.0
    });

    const ex = Math.exp(0.5);
    expect(res.isHarmonic).toBe(true);
    expect(res.z).toBeCloseTo(ex * Math.cos(1.0), 8);
    expect(res.fx).toBeCloseTo(ex * Math.cos(1.0), 8);
    expect(res.fy).toBeCloseTo(-ex * Math.sin(1.0), 8);
    expect(res.fx).toBeCloseTo(res.fxNumeric, 6);
    expect(res.fy).toBeCloseTo(res.fyNumeric, 6);
    expect(res.laplacian).toBeCloseTo(0.0, 10);
    expect(res.clairautResidual).toBe(0);
  });

  it('verifies analytic vs numeric partials and Clairaut equality on Gaussian hill and AI MSE loss', () => {
    const gauss = evaluatePartialDerivatives({
      modelId: 'gaussian-hill-saddle',
      x: 1.0,
      y: 0.5
    });
    expect(gauss.fx).toBeCloseTo(gauss.fxNumeric, 6);
    expect(gauss.fy).toBeCloseTo(gauss.fyNumeric, 6);
    expect(gauss.clairautResidual).toBe(0);

    const mse = evaluatePartialDerivatives({
      modelId: 'neural-mse-loss-surface',
      x: 2.0,
      y: 1.0
    });
    expect(mse.z).toBeCloseTo(12.0, 8);
    expect(mse.fx).toBeCloseTo(3.0, 8);
    expect(mse.fy).toBeCloseTo(14.0, 8);
    expect(mse.fxy).toBe(1);
    expect(mse.laplacian).toBe(10);
  });

  it('clamps coordinates to model bounds and rejects non-finite inputs', () => {
    const spec = getPartialDerivativeModel('thomas-cubic-paraboloid');
    const clamped = evaluatePartialDerivatives({
      modelId: 'thomas-cubic-paraboloid',
      x: 99,
      y: -99
    });
    expect(clamped.x).toBe(spec.maxCoord);
    expect(clamped.y).toBe(spec.minCoord);

    expect(() =>
      evaluatePartialDerivatives({
        modelId: 'thomas-cubic-paraboloid',
        x: Number.NaN,
        y: 0
      })
    ).toThrow(/finite/);
  });
});
