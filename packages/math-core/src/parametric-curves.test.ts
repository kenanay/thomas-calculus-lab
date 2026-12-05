import { describe, expect, it } from 'vitest';
import {
  evaluateParametricCurveAtT,
  evaluateParametricCurvesLab,
  listParametricCurveModels
} from './parametric-curves';

describe('parametric-curves math-core (Thomas 11.1)', () => {
  it('lists all 4 canonical Parametrizations of Plane Curves models', () => {
    const models = listParametricCurveModels();
    expect(models.map((m) => m.id)).toEqual([
      'circle-counterclockwise',
      'parabola-trajectory',
      'cycloid-wheel',
      'lissajous-figure-eight'
    ]);
  });

  it('evaluates canonical counterclockwise circle x=2cos(t), y=2sin(t) at t=1.00', () => {
    const result = evaluateParametricCurvesLab({
      modelId: 'circle-counterclockwise',
      t: 1.0
    });

    expect(result.position.x).toBeCloseTo(1.080605, 6);
    expect(result.position.y).toBeCloseTo(1.682942, 6);
    expect(result.velocity.dxDt).toBeCloseTo(-1.682942, 6);
    expect(result.velocity.dyDt).toBeCloseTo(1.080605, 6);
    expect(result.speed).toBeCloseTo(2.0, 6);
    expect(
      result.position.x * result.position.x + result.position.y * result.position.y
    ).toBeCloseTo(4.0, 6);
  });

  it('evaluates parabola trajectory x=t^2-2t, y=t+1 at vertex t=1.00 and satisfies x=y^2-4y+3', () => {
    const result = evaluateParametricCurvesLab({
      modelId: 'parabola-trajectory',
      t: 1.0
    });

    expect(result.position.x).toBeCloseTo(-1.0, 6);
    expect(result.position.y).toBeCloseTo(2.0, 6);
    expect(result.velocity.dxDt).toBeCloseTo(0.0, 6);
    expect(result.velocity.dyDt).toBeCloseTo(1.0, 6);
    expect(result.speed).toBeCloseTo(1.0, 6);

    for (const row of result.tableRows) {
      const cartesianX = row.y * row.y - 4 * row.y + 3;
      expect(row.x).toBeCloseTo(cartesianX, 6);
    }
  });

  it('evaluates cycloid x=t-sin(t), y=1-cos(t) at t=1.00 and cusp at t=0', () => {
    const result = evaluateParametricCurvesLab({
      modelId: 'cycloid-wheel',
      t: 1.0
    });

    expect(result.position.x).toBeCloseTo(0.158529, 6);
    expect(result.position.y).toBeCloseTo(0.459698, 6);
    expect(result.velocity.dxDt).toBeCloseTo(0.459698, 6);
    expect(result.velocity.dyDt).toBeCloseTo(0.841471, 6);
    expect(result.speed).toBeCloseTo(0.958851, 6);

    const cusp = evaluateParametricCurveAtT('cycloid-wheel', 0);
    expect(cusp.speed).toBeCloseTo(0, 8);
  });

  it('evaluates Lissajous figure-eight x=2sin(t), y=sin(2t) at t=1.00', () => {
    const result = evaluateParametricCurvesLab({
      modelId: 'lissajous-figure-eight',
      t: 1.0
    });

    expect(result.position.x).toBeCloseTo(1.682942, 6);
    expect(result.position.y).toBeCloseTo(0.909297, 6);
    expect(result.velocity.dxDt).toBeCloseTo(1.080605, 6);
    expect(result.velocity.dyDt).toBeCloseTo(-0.832294, 6);
    expect(result.speed).toBeCloseTo(1.363972, 6);
  });
});

