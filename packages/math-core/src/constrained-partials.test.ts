import { describe, expect, it } from 'vitest';
import {
  evaluateConstrainedPartials,
  listConstrainedPartialModels
} from './constrained-partials';

describe('constrained-partials pure math engine (Thomas 14.10)', () => {
  it('lists 4 canonical constrained partial derivative models', () => {
    const models = listConstrainedPartialModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'thomas-ex1-paraboloid-constraint',
      'thomas-ex2-sphere-constraint',
      'ideal-gas-thermodynamics',
      'ai-implicit-hyperparam-sensitivity'
    ]);
  });

  it('proves (dw/dx)_y = 44 vs (dw/dx)_z = 0 vs naive f_x = 4 on Thomas §14.10 Paraboloid at (2, 1, 5)', () => {
    const res = evaluateConstrainedPartials({
      modelId: 'thomas-ex1-paraboloid-constraint',
      x: 2.0,
      y: 1.0
    });

    expect(res.z).toBeCloseTo(5.0, 10);
    expect(res.w).toBeCloseTo(30.0, 10);
    expect(res.gResidual).toBeCloseTo(0, 12);
    expect(res.fx).toBeCloseTo(4.0, 10);
    expect(res.dwDxYFixed).toBeCloseTo(44.0, 10);
    expect(res.dwDxZFixed).toBeCloseTo(0.0, 10);
    expect(res.cyclicProduct).toBeCloseTo(-1.0, 10);
    expect(res.finiteDiffYFixedError).toBeLessThan(1e-6);
    expect(res.finiteDiffZFixedError).toBeLessThan(1e-6);
  });

  it('computes exact integer constrained derivatives (+1, -1, -3) on Sphere at (2, 1, 3)', () => {
    const res = evaluateConstrainedPartials({
      modelId: 'thomas-ex2-sphere-constraint',
      x: 2.0,
      y: 1.0
    });

    expect(res.z).toBeCloseTo(3.0, 10);
    expect(res.w).toBeCloseTo(13.0, 10);
    expect(res.fx).toBeCloseTo(1.0, 10);
    expect(res.dwDxYFixed).toBeCloseTo(-1.0, 10);
    expect(res.dwDxZFixed).toBeCloseTo(-3.0, 10);
    expect(res.cyclicProduct).toBeCloseTo(-1.0, 10);
    expect(res.finiteDiffYFixedError).toBeLessThan(1e-6);
    expect(res.finiteDiffZFixedError).toBeLessThan(1e-6);
  });

  it('verifies ideal gas isochoric (+5) vs isothermal (-2.5) derivatives and cyclic product -1', () => {
    const res = evaluateConstrainedPartials({
      modelId: 'ideal-gas-thermodynamics',
      x: 2.0,
      y: 3.0
    });

    expect(res.z).toBeCloseTo(6.0, 10);
    expect(res.dwDxYFixed).toBeCloseTo(5.0, 10);
    expect(res.dwDxZFixed).toBeCloseTo(-2.5, 10);
    expect(res.cyclicProduct).toBeCloseTo(-1.0, 10);
  });

  it('demonstrates sign flip between naive f_x = +0.20 and true AI implicit hypergradient (dw/dx)_y = -0.55', () => {
    const res = evaluateConstrainedPartials({
      modelId: 'ai-implicit-hyperparam-sensitivity',
      x: 1.0,
      y: 3.0
    });

    expect(res.z).toBeCloseTo(1.5, 10);
    expect(res.w).toBeCloseTo(2.15, 10);
    expect(res.fx).toBeCloseTo(0.2, 10);
    expect(res.dwDxYFixed).toBeCloseTo(-0.55, 10);
    expect(res.dwDxZFixed).toBeCloseTo(2.0, 10);
    expect(res.cyclicProduct).toBeCloseTo(-1.0, 10);
    expect(res.finiteDiffYFixedError).toBeLessThan(1e-6);
    expect(res.finiteDiffZFixedError).toBeLessThan(1e-6);
  });
});
