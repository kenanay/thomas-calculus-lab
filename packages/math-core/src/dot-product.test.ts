import { describe, expect, it } from 'vitest';
import {
  evaluateDotProduct,
  getDotProductModel,
  listDotProductModels
} from './dot-product';

describe('dot-product math-core (Thomas 12.3)', () => {
  it('lists all 4 canonical 3D dot product & projection models', () => {
    const models = listDotProductModels();
    expect(models.map((m) => m.id)).toEqual([
      'angle-projection-3d',
      'orthogonal-decomposition',
      'orthogonal-test-plane',
      'mechanical-work-transfer'
    ]);
  });

  it('evaluates angle-projection-3d golden values at t = 2.00', () => {
    const res = evaluateDotProduct({
      modelId: 'angle-projection-3d',
      t: 2.0
    });

    expect(res.normU).toBeCloseTo(3.0, 6);
    expect(res.normV).toBeCloseTo(5.0, 6);
    expect(res.dotProduct).toBeCloseTo(11.0, 6);
    expect(res.cosineTheta).toBeCloseTo(11 / 15, 6);
    expect(res.angleDegrees).toBeCloseTo(42.833428, 6);
    expect(res.angleRegime).toBe('acute');
    expect(res.scalarComp).toBeCloseTo(2.2, 6);
    expect(res.projectionP.x).toBeCloseTo(1.32, 6);
    expect(res.projectionP.y).toBeCloseTo(0.0, 6);
    expect(res.projectionP.z).toBeCloseTo(1.76, 6);
    expect(res.orthogonalN.x).toBeCloseTo(-0.32, 6);
    expect(res.orthogonalN.y).toBeCloseTo(-2.0, 6);
    expect(res.orthogonalN.z).toBeCloseTo(0.24, 6);
    expect(res.normN).toBeCloseTo(Math.sqrt(4.16), 6);
  });

  it('evaluates orthogonal-decomposition golden values at t = 2.00', () => {
    const res = evaluateDotProduct({
      modelId: 'orthogonal-decomposition',
      t: 2.0
    });

    expect(res.normU).toBeCloseTo(7.0, 6);
    expect(res.normV).toBeCloseTo(3.0, 6);
    expect(res.dotProduct).toBeCloseTo(-4.0, 6);
    expect(res.cosineTheta).toBeCloseTo(-4 / 21, 6);
    expect(res.angleDegrees).toBeCloseTo(100.980575, 6);
    expect(res.angleRegime).toBe('obtuse');
    expect(res.scalarComp).toBeCloseTo(-4 / 3, 6);
    expect(res.projectionP.x).toBeCloseTo(-4 / 9, 6);
    expect(res.projectionP.y).toBeCloseTo(8 / 9, 6);
    expect(res.projectionP.z).toBeCloseTo(8 / 9, 6);
  });

  it('evaluates orthogonal-test-plane exact orthogonality at t = 2.00', () => {
    const res = evaluateDotProduct({
      modelId: 'orthogonal-test-plane',
      t: 2.0
    });

    expect(res.dotProduct).toBeCloseTo(0.0, 6);
    expect(res.cosineTheta).toBeCloseTo(0.0, 6);
    expect(res.angleDegrees).toBeCloseTo(90.0, 6);
    expect(res.angleRegime).toBe('orthogonal');
    expect(res.scalarComp).toBeCloseTo(0.0, 6);
    expect(res.projectionP).toEqual({ x: 0, y: 0, z: -0 });
    expect(res.orthogonalN).toEqual({ x: 3, y: 2, z: 2 });
  });

  it('evaluates mechanical-work-transfer golden values at t = 2.00', () => {
    const res = evaluateDotProduct({
      modelId: 'mechanical-work-transfer',
      t: 2.0
    });

    expect(res.normU).toBeCloseTo(Math.sqrt(45), 6);
    expect(res.normV).toBeCloseTo(5.0, 6);
    expect(res.dotProduct).toBeCloseTo(26.0, 6);
    expect(res.cosineTheta).toBeCloseTo(26 / (5 * Math.sqrt(45)), 6);
    expect(res.angleDegrees).toBeCloseTo(39.179531, 6);
    expect(res.scalarComp).toBeCloseTo(5.2, 6);
    expect(res.projectionP.x).toBeCloseTo(4.16, 6);
    expect(res.projectionP.y).toBeCloseTo(0.0, 6);
    expect(res.projectionP.z).toBeCloseTo(3.12, 6);
  });

  it('clamps out-of-range t and rejects non-finite t or invalid modelId', () => {
    const clamped = evaluateDotProduct({
      modelId: 'angle-projection-3d',
      t: 99
    });
    expect(clamped.t).toBe(4.0);

    expect(() =>
      evaluateDotProduct({ modelId: 'angle-projection-3d', t: Number.NaN })
    ).toThrow(/finite/);
    expect(() => getDotProductModel('invalid' as never)).toThrow(/Unknown/);
  });
});
