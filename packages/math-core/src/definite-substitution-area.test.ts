import { describe, expect, it } from 'vitest';
import {
  calculateDefiniteAreaState,
  DEFINITE_AREA_MODELS,
  numericalIntegrate,
  simulateModelDistributionComparison,
} from './definite-substitution-area';

describe('definite-substitution-area (Thomas 5.6)', () => {
  it('Model 1 (def-sub-limits): verifies bounds transformation and exact value (2*sqrt(2)-1)/3', () => {
    const res = calculateDefiniteAreaState('def-sub-limits');

    expect(res.a).toBe(0.0);
    expect(res.b).toBe(1.0);
    expect(res.uA).toBe(1.0); // u(0) = 1 + 0^2 = 1
    expect(res.uB).toBe(2.0); // u(1) = 1 + 1^2 = 2

    const expectedExact = (2 * Math.SQRT2 - 1) / 3; // ≈ 0.6094757
    expect(res.exactArea).toBeCloseTo(expectedExact, 6);
    expect(res.numericalArea).toBeCloseTo(expectedExact, 5);
    expect(res.areaError).toBeLessThan(1e-5);

    // Verify transformed integral in u-space directly: (1/2) \int_1^2 \sqrt{u} du
    const uIntegral = numericalIntegrate((u) => 0.5 * Math.sqrt(u), 1.0, 2.0, 100);
    expect(uIntegral).toBeCloseTo(expectedExact, 5);
  });

  it('Model 2 (area-two-curves): computes exact area 4.5 between parabola y = 2-x^2 and line y = -x', () => {
    const res = calculateDefiniteAreaState('area-two-curves');

    expect(res.a).toBe(-1.0);
    expect(res.b).toBe(2.0);
    expect(res.exactArea).toBe(4.5);
    expect(res.numericalArea).toBeCloseTo(4.5, 5);
    expect(res.areaError).toBeLessThan(1e-5);
    expect(res.intersectionPoints).toEqual([-1.0, 2.0]);
  });

  it('Model 3 (area-intersecting-split): computes split area 2*(sqrt(2)-1) between sin(x) and cos(x)', () => {
    const res = calculateDefiniteAreaState('area-intersecting-split');

    const expectedExact = 2 * (Math.SQRT2 - 1); // ≈ 0.8284271
    expect(res.exactArea).toBeCloseTo(expectedExact, 6);
    expect(res.numericalArea).toBeCloseTo(expectedExact, 4);
    expect(res.areaError).toBeLessThan(1e-4);
    expect(res.intersectionPoints[0]).toBeCloseTo(Math.PI / 4, 5);
  });

  it('Model 4 (area-dy-integration): computes horizontal slices dy area 4.5 between x = y+2 and x = y^2', () => {
    const res = calculateDefiniteAreaState('area-dy-integration');

    expect(res.exactArea).toBe(4.5);
    expect(res.numericalArea).toBeCloseTo(4.5, 5);
    expect(res.areaError).toBeLessThan(1e-5);
    expect(DEFINITE_AREA_MODELS['area-dy-integration'].isYIntegration).toBe(true);
  });

  it('numericalIntegrate: returns 0 when bounds are equal', () => {
    const val = numericalIntegrate((x) => x * x, 2.0, 2.0);
    expect(val).toBe(0);
  });

  it('Distribution Comparison AI bridge: evaluates TV and Wasserstein-1 metrics', () => {
    // Identical distributions -> distances are 0
    const zeroDiff = simulateModelDistributionComparison(0.0, 1.0, 0.0, 1.0);
    expect(zeroDiff.tvDistance).toBeCloseTo(0, 4);
    expect(zeroDiff.wasserstein1Distance).toBeCloseTo(0, 4);

    // Shifted distribution: muP = 0, muQ = 1.2 -> strictly positive distances
    const shifted = simulateModelDistributionComparison(0.0, 1.0, 1.2, 1.0);
    expect(shifted.tvDistance).toBeGreaterThan(0.2);
    expect(shifted.tvDistance).toBeLessThan(1.0); // TV is bounded in [0, 1]
    expect(shifted.wasserstein1Distance).toBeGreaterThan(0.5);
  });
});
