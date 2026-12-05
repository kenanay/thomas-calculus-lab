import { describe, expect, it } from 'vitest';
import {
  evaluatePolarConicLab,
  listPolarConicModels
} from './polar-conics';

describe('polar-conics math engine (Thomas 11.7)', () => {
  it('lists all 4 canonical polar conic orbit models', () => {
    const models = listPolarConicModels();
    expect(models.map((m) => m.id)).toEqual([
      'kepler-ellipse',
      'halley-orbit',
      'polar-parabola',
      'polar-hyperbola'
    ]);
  });

  it('evaluates Keplerian Ellipse r = 6 / (2 + cos(theta)) at theta = 1.00', () => {
    const res = evaluatePolarConicLab({
      modelId: 'kepler-ellipse',
      theta: 1.0
    });
    expect(res.eccentricity).toBeCloseTo(0.5, 6);
    expect(res.r).toBeCloseTo(2.361924, 6);
    expect(res.position.x).toBeCloseTo(1.276153, 6);
    expect(res.position.y).toBeCloseTo(1.987490, 6);
    expect(res.focusDirectrixRatio).toBeCloseTo(0.5, 6);
    expect(res.perihelionRMin).toBeCloseTo(2.0, 6);
    expect(res.aphelionRMax).toBeCloseTo(6.0, 6);
  });

  it('evaluates Halley High-Eccentricity Orbit r = 1.6 / (1 + 0.8*cos(theta)) at theta = 1.00', () => {
    const res = evaluatePolarConicLab({
      modelId: 'halley-orbit',
      theta: 1.0
    });
    expect(res.eccentricity).toBeCloseTo(0.8, 6);
    expect(res.r).toBeCloseTo(1.117130, 6);
    expect(res.position.x).toBeCloseTo(0.603588, 6);
    expect(res.position.y).toBeCloseTo(0.940032, 6);
    expect(res.focusDirectrixRatio).toBeCloseTo(0.8, 6);
    expect(res.perihelionRMin).toBeCloseTo(0.888889, 6);
    expect(res.aphelionRMax).toBeCloseTo(8.0, 6);
  });

  it('evaluates Parabolic Escape Trajectory r = 2 / (1 + cos(theta)) at theta = 1.00', () => {
    const res = evaluatePolarConicLab({
      modelId: 'polar-parabola',
      theta: 1.0
    });
    expect(res.eccentricity).toBeCloseTo(1.0, 6);
    expect(res.r).toBeCloseTo(1.298446, 6);
    expect(res.position.x).toBeCloseTo(0.701554, 6);
    expect(res.position.y).toBeCloseTo(1.092605, 6);
    expect(res.focusDirectrixRatio).toBeCloseTo(1.0, 6);
    expect(res.perihelionRMin).toBeCloseTo(1.0, 6);
    expect(res.aphelionRMax).toBeNull();
  });

  it('evaluates Hyperbolic Flyby r = 3 / (1 + 1.5*cos(theta)) at theta = 1.00', () => {
    const res = evaluatePolarConicLab({
      modelId: 'polar-hyperbola',
      theta: 1.0
    });
    expect(res.eccentricity).toBeCloseTo(1.5, 6);
    expect(res.r).toBeCloseTo(1.657043, 6);
    expect(res.position.x).toBeCloseTo(0.895304, 6);
    expect(res.position.y).toBeCloseTo(1.394354, 6);
    expect(res.focusDirectrixRatio).toBeCloseTo(1.5, 6);
    expect(res.perihelionRMin).toBeCloseTo(1.2, 6);
  });

  it('clamps non-finite or out-of-range theta inputs safely', () => {
    const nanRes = evaluatePolarConicLab({
      modelId: 'kepler-ellipse',
      theta: Number.NaN
    });
    expect(nanRes.theta).toBe(0);
    expect(nanRes.r).toBeCloseTo(2.0, 6);
  });
});
