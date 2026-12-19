import { describe, expect, it } from 'vitest';
import {
  evaluateDirectionalGradient,
  getDirectionalGradientModel,
  listDirectionalGradientModels
} from './directional-gradient';

describe('directional-gradient math-core (Thomas 14.5)', () => {
  it('lists all 4 canonical Thomas 14.5 directional derivative and gradient models', () => {
    const models = listDirectionalGradientModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'elliptic-bowl-345',
      'thomas-ex3-ellipse-normal',
      'saddle-gradient-field',
      'gaussian-peak-ascent'
    ]);
  });

  it('evaluates 3-4-5 elliptic bowl gradient, steepest ascent/descent, and level-curve orthogonality', () => {
    const res = evaluateDirectionalGradient({
      modelId: 'elliptic-bowl-345',
      x: 3.0,
      y: 2.0,
      angleDeg: 0
    });

    expect(res.zValue).toBeCloseTo(8.5, 8);
    expect(res.gradient.x).toBeCloseTo(3.0, 8);
    expect(res.gradient.y).toBeCloseTo(4.0, 8);
    expect(res.gradientNorm).toBeCloseTo(5.0, 8);
    expect(res.directionalDeriv).toBeCloseTo(3.0, 8);
    expect(res.directionalDeriv).toBeCloseTo(res.directionalDerivNumeric, 6);
    expect(res.maxAscentRate).toBeCloseTo(5.0, 8);
    expect(res.maxDescentRate).toBeCloseTo(-5.0, 8);
    expect(res.levelTangentDotGrad).toBeCloseTo(0.0, 12);

    // Along steepest ascent angle, D_u f = +|grad|
    const ascent = evaluateDirectionalGradient({
      modelId: 'elliptic-bowl-345',
      x: 3.0,
      y: 2.0,
      angleDeg: res.steepestAscentAngleDeg
    });
    expect(ascent.directionalDeriv).toBeCloseTo(5.0, 6);

    // Along steepest descent angle, D_u f = -|grad|
    const descent = evaluateDirectionalGradient({
      modelId: 'elliptic-bowl-345',
      x: 3.0,
      y: 2.0,
      angleDeg: res.steepestDescentAngleDeg
    });
    expect(descent.directionalDeriv).toBeCloseTo(-5.0, 6);

    // Along level-curve tangent angle, D_u f = 0
    const tangent = evaluateDirectionalGradient({
      modelId: 'elliptic-bowl-345',
      x: 3.0,
      y: 2.0,
      angleDeg: res.tangentAngleDeg
    });
    expect(tangent.directionalDeriv).toBeCloseTo(0.0, 6);
  });

  it('verifies Gaussian peak gradient points inward (180 deg from (2,0)) and matches numeric derivative', () => {
    const res = evaluateDirectionalGradient({
      modelId: 'gaussian-peak-ascent',
      x: 2.0,
      y: 0.0,
      angleDeg: 180
    });

    const expected = 4 * Math.exp(-1);
    expect(res.gradient.x).toBeCloseTo(-expected, 6);
    expect(res.gradient.y).toBeCloseTo(0.0, 8);
    expect(res.directionalDeriv).toBeCloseTo(expected, 6);
    expect(res.directionalDeriv).toBeCloseTo(res.directionalDerivNumeric, 6);
    expect(res.steepestAscentAngleDeg).toBeCloseTo(180, 6);
  });

  it('verifies Thomas Ex. 3 ellipse normal and Saddle 4-3-5 gradient norm', () => {
    const ell = evaluateDirectionalGradient({
      modelId: 'thomas-ex3-ellipse-normal',
      x: 2.0,
      y: 1.0,
      angleDeg: 90
    });
    expect(ell.gradient.x).toBeCloseTo(4.0, 8);
    expect(ell.gradient.y).toBeCloseTo(8.0, 8);
    expect(ell.directionalDeriv).toBeCloseTo(8.0, 8);

    const sad = evaluateDirectionalGradient({
      modelId: 'saddle-gradient-field',
      x: 2.0,
      y: 1.5,
      angleDeg: 0
    });
    expect(sad.gradient.x).toBeCloseTo(4.0, 8);
    expect(sad.gradient.y).toBeCloseTo(-3.0, 8);
    expect(sad.gradientNorm).toBeCloseTo(5.0, 8);
  });

  it('clamps coordinates, wraps angles modulo 360, and rejects non-finite inputs', () => {
    const spec = getDirectionalGradientModel('elliptic-bowl-345');
    const res = evaluateDirectionalGradient({
      modelId: 'elliptic-bowl-345',
      x: 99,
      y: -99,
      angleDeg: -90
    });
    expect(res.x).toBe(spec.maxCoord);
    expect(res.y).toBe(spec.minCoord);
    expect(res.angleDeg).toBe(270);

    expect(() =>
      evaluateDirectionalGradient({
        modelId: 'elliptic-bowl-345',
        x: Number.NaN,
        y: 1,
        angleDeg: 0
      })
    ).toThrow(/finite/);
  });
});
