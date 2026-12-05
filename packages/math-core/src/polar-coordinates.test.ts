import { describe, expect, it } from 'vitest';
import {
  cartesianToPolar,
  evaluatePolarCoordinatesLab,
  listPolarCoordinatesModels,
  polarToCartesian
} from './polar-coordinates';

describe('polar-coordinates math-core (Thomas 11.3)', () => {
  it('lists all 4 canonical Polar Coordinates models', () => {
    const models = listPolarCoordinatesModels();
    expect(models.map((m) => m.id)).toEqual([
      'polar-circle-cos',
      'polar-circle-sin',
      'cartesian-line-polar',
      'cardioid-radial'
    ]);
  });

  it('evaluates polar-to-Cartesian conversion and equivalent polar representations at (r=2.00, theta=1.00)', () => {
    const result = evaluatePolarCoordinatesLab({
      modelId: 'polar-circle-cos',
      r: 2.0,
      theta: 1.0
    });

    expect(result.cartesian.x).toBeCloseTo(1.080605, 6);
    expect(result.cartesian.y).toBeCloseTo(1.682942, 6);
    expect(result.thetaDegrees).toBeCloseTo(57.29578, 5);
    expect(result.equivalentPairs.oppositeSignPlusPi.r).toBeCloseTo(-2.0, 6);
    expect(result.equivalentPairs.oppositeSignPlusPi.theta).toBeCloseTo(4.141593, 6);
    expect(result.equivalentPairs.sameSignPlus2Pi.theta).toBeCloseTo(7.283185, 6);
    expect(result.curveAtTheta.r).toBeCloseTo(2.161209, 6);
  });

  it('verifies negative r representation (-r, theta + pi) maps to the exact same Cartesian point (x, y)', () => {
    const direct = polarToCartesian(2.0, 1.0);
    const opposite = polarToCartesian(-2.0, 1.0 + Math.PI);
    expect(opposite.x).toBeCloseTo(direct.x, 12);
    expect(opposite.y).toBeCloseTo(direct.y, 12);
  });

  it('converts Cartesian coordinates back to principal polar coordinates accurately', () => {
    const pol = cartesianToPolar(1.0806046117362795, 1.682941969615793);
    expect(pol.r).toBeCloseTo(2.0, 6);
    expect(pol.theta).toBeCloseTo(1.0, 6);
  });

  it('evaluates all 4 canonical polar curves at theta = 1.00 rad', () => {
    const sinCircle = evaluatePolarCoordinatesLab({
      modelId: 'polar-circle-sin',
      r: 2.0,
      theta: 1.0
    });
    expect(sinCircle.curveAtTheta.r).toBeCloseTo(3.365884, 6);

    const lineModel = evaluatePolarCoordinatesLab({
      modelId: 'cartesian-line-polar',
      r: 2.0,
      theta: 1.0
    });
    expect(lineModel.curveAtTheta.r).toBeCloseTo(1.447415, 6);
    expect(lineModel.curveAtTheta.x + lineModel.curveAtTheta.y).toBeCloseTo(2.0, 6);

    const cardioid = evaluatePolarCoordinatesLab({
      modelId: 'cardioid-radial',
      r: 2.0,
      theta: 1.0
    });
    expect(cardioid.curveAtTheta.r).toBeCloseTo(0.919395, 6);
  });
});
