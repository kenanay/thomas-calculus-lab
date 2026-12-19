import { describe, expect, it } from 'vitest';
import {
  evaluateMultivariableChainRule,
  getMultivariableChainModel,
  listMultivariableChainModels
} from './multivariable-chain-rule';

describe('multivariable-chain-rule math-core (Thomas 14.4)', () => {
  it('lists all 4 canonical Thomas 14.4 multivariable chain rule models', () => {
    const models = listMultivariableChainModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'thomas-ex1-two-branch',
      'thomas-ex2-three-branch',
      'polar-two-input-tree',
      'ai-residual-comp-graph'
    ]);
  });

  it('evaluates Thomas Ex. 1 (w = xy, x=cos t, y=sin t) matching cos(2t) and central finite difference', () => {
    const res = evaluateMultivariableChainRule({
      modelId: 'thomas-ex1-two-branch',
      paramT: 0.5,
      paramS: 1.0
    });

    expect(res.branches).toHaveLength(2);
    expect(res.outputValue).toBeCloseTo(0.5 * Math.sin(1.0), 8);
    expect(res.totalDerivPrimary).toBeCloseTo(Math.cos(1.0), 8);
    expect(res.totalDerivPrimary).toBeCloseTo(res.totalDerivPrimaryNumeric, 6);
  });

  it('evaluates Thomas Ex. 2 (3-branch helix w = xy + z) matching cos(2t) + 1', () => {
    const res = evaluateMultivariableChainRule({
      modelId: 'thomas-ex2-three-branch',
      paramT: 0.5,
      paramS: 1.0
    });

    expect(res.branches).toHaveLength(3);
    expect(res.totalDerivPrimary).toBeCloseTo(Math.cos(1.0) + 1, 8);
    expect(res.totalDerivPrimary).toBeCloseTo(res.totalDerivPrimaryNumeric, 6);
  });

  it('evaluates polar two-input tree (u, v) for both ∂w/∂u and ∂w/∂v', () => {
    const res = evaluateMultivariableChainRule({
      modelId: 'polar-two-input-tree',
      paramT: 2.0,
      paramS: 0.5
    });

    const expectedDu = 4 * (Math.cos(0.5) ** 2 + 3 * Math.sin(0.5) ** 2);
    const expectedDv = 8 * Math.sin(1.0);
    expect(res.totalDerivPrimary).toBeCloseTo(expectedDu, 8);
    expect(res.totalDerivPrimary).toBeCloseTo(res.totalDerivPrimaryNumeric, 6);
    expect(res.totalDerivSecondary).toBeCloseTo(expectedDv, 8);
  });

  it('sums both nonlinear and skip branches on AI residual computation graph', () => {
    const res = evaluateMultivariableChainRule({
      modelId: 'ai-residual-comp-graph',
      paramT: 1.0,
      paramS: 1.0
    });

    const a = Math.tanh(1.0);
    const err = a + 1.0 - 2.0;
    const expectedGrad = err * (1 - a * a + 1);
    expect(res.outputValue).toBeCloseTo(0.5 * err * err, 8);
    expect(res.totalDerivPrimary).toBeCloseTo(expectedGrad, 8);
    expect(res.totalDerivPrimary).toBeCloseTo(res.totalDerivPrimaryNumeric, 6);
  });

  it('clamps parameters to model bounds and rejects non-finite inputs', () => {
    const spec = getMultivariableChainModel('thomas-ex1-two-branch');
    const clamped = evaluateMultivariableChainRule({
      modelId: 'thomas-ex1-two-branch',
      paramT: 99,
      paramS: 1
    });
    expect(clamped.paramT).toBe(spec.maxT);

    expect(() =>
      evaluateMultivariableChainRule({
        modelId: 'thomas-ex1-two-branch',
        paramT: Number.NaN,
        paramS: 1
      })
    ).toThrow(/finite/);
  });
});
