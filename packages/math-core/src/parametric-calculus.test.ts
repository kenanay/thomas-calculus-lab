import { describe, expect, it } from 'vitest';
import {
  evaluateParametricCalculusLab,
  evaluateParametricCalculusPoint,
  listParametricCalculusModels
} from './parametric-calculus';

describe('parametric-calculus math-core (Thomas 11.2)', () => {
  it('lists all 4 canonical Calculus with Parametric Curves models', () => {
    const models = listParametricCalculusModels();
    expect(models.map((m) => m.id)).toEqual([
      'cycloid-arch-calculus',
      'astroid-hypocycloid',
      'cubic-loop-tangents',
      'circle-arc-surface'
    ]);
  });

  it('evaluates cycloid arch derivatives, concavity, and arc length at t = 1.00 (Examples 2 & 6)', () => {
    const result = evaluateParametricCalculusLab({
      modelId: 'cycloid-arch-calculus',
      t: 1.0
    });

    expect(result.position.x).toBeCloseTo(0.158529, 6);
    expect(result.position.y).toBeCloseTo(0.459698, 6);
    expect(result.dxDt).toBeCloseTo(0.459698, 6);
    expect(result.dyDt).toBeCloseTo(0.841471, 6);
    expect(result.dyDx!).toBeCloseTo(1.830488, 6);
    expect(result.d2yDx2!).toBeCloseTo(-4.732116, 6);
    expect(result.arcLength).toBeCloseTo(0.48967, 6);
    expect(result.totalCurveArcLength).toBeCloseTo(8.0, 6);
    expect(result.concavityKey).toBe('concave-down');
  });

  it('evaluates astroid hypocycloid x=cos^3(t), y=sin^3(t) at t = 1.00 (Example 5)', () => {
    const result = evaluateParametricCalculusLab({
      modelId: 'astroid-hypocycloid',
      t: 1.0
    });

    expect(result.dxDt).toBeCloseTo(-0.736943, 6);
    expect(result.dyDt).toBeCloseTo(1.147721, 6);
    expect(result.dyDx!).toBeCloseTo(-1.557408, 6);
    expect(result.d2yDx2!).toBeCloseTo(4.64828, 6);
    expect(result.arcLength).toBeCloseTo(1.06211, 6);
    expect(result.totalCurveArcLength).toBeCloseTo(1.5, 6);
    expect(result.concavityKey).toBe('concave-up');
  });

  it('detects horizontal tangent dy/dx = 0 and positive concavity d2y/dx2 = 1.5 on cubic loop at t = 1.00 (Examples 1 & 3)', () => {
    const result = evaluateParametricCalculusLab({
      modelId: 'cubic-loop-tangents',
      t: 1.0
    });

    expect(result.position.x).toBeCloseTo(1.0, 6);
    expect(result.position.y).toBeCloseTo(-2.0, 6);
    expect(result.dxDt).toBeCloseTo(2.0, 6);
    expect(result.dyDt).toBeCloseTo(0.0, 6);
    expect(result.dyDx!).toBeCloseTo(0.0, 6);
    expect(result.d2yDx2!).toBeCloseTo(1.5, 6);
    expect(result.tangentTypeKey).toBe('horizontal');

    const verticalPt = evaluateParametricCalculusPoint('cubic-loop-tangents', 0);
    expect(verticalPt.dyDx).toBeNull();
  });

  it('evaluates circle arc length L(t) = 2t and slope dy/dx = -cot(t) at t = 1.00 (Example 4)', () => {
    const result = evaluateParametricCalculusLab({
      modelId: 'circle-arc-surface',
      t: 1.0
    });

    expect(result.dxDt).toBeCloseTo(-1.682942, 6);
    expect(result.dyDt).toBeCloseTo(1.080605, 6);
    expect(result.dyDx!).toBeCloseTo(-0.642093, 6);
    expect(result.d2yDx2!).toBeCloseTo(-0.839175, 6);
    expect(result.arcLength).toBeCloseTo(2.0, 6);
  });
});

