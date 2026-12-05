import { describe, expect, it } from 'vitest';
import {
  evaluatePolarAreaLengthLab,
  evaluatePolarAreaLengthPoint,
  listPolarAreaLengthModels
} from './polar-areas-lengths';

describe('polar-areas-lengths math engine (Thomas 11.5)', () => {
  it('lists all 4 canonical polar area and arc length models', () => {
    const models = listPolarAreaLengthModels();
    expect(models.map((m) => m.id)).toEqual([
      'cardioid',
      'logarithmic-spiral',
      'three-leaved-rose',
      'archimedean-spiral'
    ]);
  });

  it('evaluates Cardioid r = 1 - cos(theta) area and length at theta = 1.50 and full 2*pi', () => {
    const res = evaluatePolarAreaLengthLab({
      modelId: 'cardioid',
      theta: 1.5
    });
    expect(res.r).toBeCloseTo(0.929263, 6);
    expect(res.areaDensity).toBeCloseTo(0.431765, 6);
    expect(res.arcSpeed).toBeCloseTo(1.363278, 6);
    expect(res.cumulativeArea).toBeCloseTo(0.145145, 6);
    expect(res.cumulativeLength).toBeCloseTo(1.073245, 6);
    expect(res.sectors.length).toBe(12);

    const full = evaluatePolarAreaLengthPoint('cardioid', 2 * Math.PI);
    expect(full.cumulativeArea).toBeCloseTo((3 * Math.PI) / 2, 6);
    expect(full.cumulativeLength).toBeCloseTo(8, 6);
  });

  it('evaluates Logarithmic Spiral r = exp(0.2*theta) area and length at theta = 1.50', () => {
    const res = evaluatePolarAreaLengthLab({
      modelId: 'logarithmic-spiral',
      theta: 1.5
    });
    expect(res.r).toBeCloseTo(1.349859, 6);
    expect(res.areaDensity).toBeCloseTo(0.911059, 6);
    expect(res.arcSpeed).toBeCloseTo(1.376591, 6);
    expect(res.cumulativeArea).toBeCloseTo(1.027649, 6);
    expect(res.cumulativeLength).toBeCloseTo(1.783937, 6);
  });

  it('evaluates Three-Leaved Rose r = 2*cos(3*theta) area and length at theta = 1.50 and pi', () => {
    const res = evaluatePolarAreaLengthLab({
      modelId: 'three-leaved-rose',
      theta: 1.5
    });
    expect(res.r).toBeCloseTo(-0.421592, 6);
    expect(res.areaDensity).toBeCloseTo(0.088870, 6);
    expect(res.arcSpeed).toBeCloseTo(5.880313, 6);
    expect(res.cumulativeArea).toBeCloseTo(1.568686, 6);
    expect(res.cumulativeLength).toBeCloseTo(6.260499, 6);

    const full = evaluatePolarAreaLengthPoint('three-leaved-rose', Math.PI);
    expect(full.cumulativeArea).toBeCloseTo(Math.PI, 6);
  });

  it('evaluates Archimedean Spiral r = 0.5*theta area and length at theta = 1.50', () => {
    const res = evaluatePolarAreaLengthLab({
      modelId: 'archimedean-spiral',
      theta: 1.5
    });
    expect(res.r).toBeCloseTo(0.75, 6);
    expect(res.areaDensity).toBeCloseTo(0.28125, 6);
    expect(res.arcSpeed).toBeCloseTo(0.901388, 6);
    expect(res.cumulativeArea).toBeCloseTo(0.140625, 6);
    expect(res.cumulativeLength).toBeCloseTo(0.974732, 6);
  });

  it('clamps non-finite or out-of-range theta inputs safely', () => {
    const nanRes = evaluatePolarAreaLengthLab({
      modelId: 'cardioid',
      theta: Number.NaN
    });
    expect(nanRes.theta).toBe(0);
    expect(nanRes.cumulativeArea).toBe(0);
    expect(nanRes.cumulativeLength).toBe(0);

    const overRes = evaluatePolarAreaLengthLab({
      modelId: 'cardioid',
      theta: 99
    });
    expect(overRes.theta).toBeCloseTo(6.28, 6);
  });
});
