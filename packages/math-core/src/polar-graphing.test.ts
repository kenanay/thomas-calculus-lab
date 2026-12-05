import { describe, expect, it } from 'vitest';
import {
  evaluatePolarGraphingLab,
  evaluatePolarGraphingPoint,
  listPolarGraphingModels
} from './polar-graphing';

describe('polar-graphing math-core (Thomas 11.4)', () => {
  it('lists all 4 canonical Graphing Polar Coordinate Equations models', () => {
    const models = listPolarGraphingModels();
    expect(models.map((m) => m.id)).toEqual([
      'four-leaved-rose',
      'cardioid-cos',
      'limacon-inner-loop',
      'archimedean-spiral'
    ]);
  });

  it('evaluates four-leaved rose r = 2 cos(2 theta) at theta = 0.50 rad (Example 2)', () => {
    const result = evaluatePolarGraphingLab({
      modelId: 'four-leaved-rose',
      theta: 0.5
    });

    expect(result.r).toBeCloseTo(1.080605, 6);
    expect(result.drDtheta).toBeCloseTo(-3.365884, 6);
    expect(result.position.x).toBeCloseTo(0.94832, 6);
    expect(result.position.y).toBeCloseTo(0.518069, 6);
    expect(result.dyDx!).toBeCloseTo(0.191644, 6);
    expect(result.spec.symmetryKey).toBe('all-three');
  });

  it('evaluates cardioid r = 1 - cos(theta) at theta = 0.50 rad (Example 1)', () => {
    const result = evaluatePolarGraphingLab({
      modelId: 'cardioid-cos',
      theta: 0.5
    });

    expect(result.r).toBeCloseTo(0.122417, 6);
    expect(result.drDtheta).toBeCloseTo(0.479426, 6);
    expect(result.position.x).toBeCloseTo(0.107431, 6);
    expect(result.position.y).toBeCloseTo(0.05869, 6);
    expect(result.dyDx!).toBeCloseTo(0.931596, 6);

    const cuspAtOrigin = evaluatePolarGraphingPoint('cardioid-cos', 0);
    expect(cuspAtOrigin.r).toBeCloseTo(0, 12);
    expect(cuspAtOrigin.dyDx).toBeNull();
  });

  it('evaluates limacon with inner loop r = 1 + 2 cos(theta) at theta = 0.50 rad', () => {
    const result = evaluatePolarGraphingLab({
      modelId: 'limacon-inner-loop',
      theta: 0.5
    });

    expect(result.r).toBeCloseTo(2.755165, 6);
    expect(result.drDtheta).toBeCloseTo(-0.958851, 6);
    expect(result.position.x).toBeCloseTo(2.417885, 6);
    expect(result.position.y).toBeCloseTo(1.320897, 6);
    expect(result.dyDx!).toBeCloseTo(-0.905576, 6);
  });

  it('evaluates Archimedean spiral r = 0.5 theta at theta = 0.50 rad', () => {
    const result = evaluatePolarGraphingLab({
      modelId: 'archimedean-spiral',
      theta: 0.5
    });

    expect(result.r).toBeCloseTo(0.25, 6);
    expect(result.drDtheta).toBeCloseTo(0.5, 6);
    expect(result.position.x).toBeCloseTo(0.219396, 6);
    expect(result.position.y).toBeCloseTo(0.119856, 6);
    expect(result.dyDx!).toBeCloseTo(1.439505, 6);
  });
});
