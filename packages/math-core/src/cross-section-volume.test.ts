import { describe, expect, it } from 'vitest';
import {
  calculateAnalyticalVolume,
  calculateCrossSectionVolumeState,
  getCrossSectionArea,
  getInnerRadius,
  getOuterRadius,
  numericalIntegrateVolume,
  simulateVolumetricAiBridge,
} from './cross-section-volume';

describe('cross-section-volume math core (Thomas 6.1)', () => {
  it('Model 1: verifies disk method for y = √x on [0, 4] with exact V = 8π', () => {
    const a = 0;
    const b = 4;
    const expected = 8 * Math.PI; // ~25.1327412287

    const analytical = calculateAnalyticalVolume('disk-revolution-sqrt', a, b);
    const numerical = numericalIntegrateVolume('disk-revolution-sqrt', a, b, 200);

    expect(analytical).toBeCloseTo(expected, 6);
    expect(numerical).toBeCloseTo(expected, 4);
    expect(Math.abs(analytical - expected)).toBeLessThan(1e-9);

    // Cross-section area at x = 1: A(1) = \pi (1) = \pi
    expect(getCrossSectionArea('disk-revolution-sqrt', 1)).toBeCloseTo(Math.PI, 6);
    // Outer radius at x = 4: R(4) = 2
    expect(getOuterRadius('disk-revolution-sqrt', 4)).toBeCloseTo(2, 6);
  });

  it('Model 2: verifies washer method for y = -x + 3 and y = x² + 1 on [-2, 1] with exact V = 117π/5', () => {
    const a = -2;
    const b = 1;
    const expected = (117 * Math.PI) / 5; // 23.4 * \pi ~ 73.51326804

    const analytical = calculateAnalyticalVolume('washer-revolution-parabola', a, b);
    const numerical = numericalIntegrateVolume('washer-revolution-parabola', a, b, 200);

    expect(analytical).toBeCloseTo(expected, 5);
    expect(numerical).toBeCloseTo(expected, 4);

    // At intersection x = -2: R(-2) = 5, r(-2) = 5 => washer area is 0
    expect(getOuterRadius('washer-revolution-parabola', -2)).toBeCloseTo(5, 5);
    expect(getInnerRadius('washer-revolution-parabola', -2)).toBeCloseTo(5, 5);
    expect(getCrossSectionArea('washer-revolution-parabola', -2)).toBeCloseTo(0, 5);
    // At intersection x = 1: R(1) = 2, r(1) = 2 => washer area is 0
    expect(getOuterRadius('washer-revolution-parabola', 1)).toBeCloseTo(2, 5);
    expect(getInnerRadius('washer-revolution-parabola', 1)).toBeCloseTo(2, 5);
    expect(getCrossSectionArea('washer-revolution-parabola', 1)).toBeCloseTo(0, 5);
    // At x = 0: R(0) = 3, r(0) = 1 => A(0) = \pi (9 - 1) = 8\pi
    expect(getCrossSectionArea('washer-revolution-parabola', 0)).toBeCloseTo(8 * Math.PI, 5);
  });

  it('Model 3: verifies geometric square cross-sections on circular base with exact V = 128/3', () => {
    const a = -2;
    const b = 2;
    const expected = 128 / 3; // ~42.666667

    const analytical = calculateAnalyticalVolume('cross-section-square', a, b);
    const numerical = numericalIntegrateVolume('cross-section-square', a, b, 200);

    expect(analytical).toBeCloseTo(expected, 5);
    expect(numerical).toBeCloseTo(expected, 4);

    // At x = 0: s(0) = 2 * 2 = 4 => A(0) = 16
    expect(getCrossSectionArea('cross-section-square', 0)).toBeCloseTo(16, 5);
    // At x = 2: s(2) = 0 => A(2) = 0
    expect(getCrossSectionArea('cross-section-square', 2)).toBeCloseTo(0, 5);
  });

  it('Model 4: verifies dy disk method for x = √y on [0, 4] with exact V = 8π', () => {
    const c = 0;
    const d = 4;
    const expected = 8 * Math.PI;

    const analytical = calculateAnalyticalVolume('disk-dy-revolution', c, d);
    const numerical = numericalIntegrateVolume('disk-dy-revolution', c, d, 200);

    expect(analytical).toBeCloseTo(expected, 6);
    expect(numerical).toBeCloseTo(expected, 4);
  });

  it('verifies Riemann cylinder sum convergence as numSlices increases', () => {
    // A(x) is degree 4 polynomial, so midpoint Riemann rule error decreases with 1/N^2
    const coarse = calculateCrossSectionVolumeState('washer-revolution-parabola', -2, 1, 4);
    const fine = calculateCrossSectionVolumeState('washer-revolution-parabola', -2, 1, 40);

    expect(coarse.slices.length).toBe(4);
    expect(fine.slices.length).toBe(40);

    // Fine Riemann sum should be closer to analytical volume than coarse sum
    expect(fine.absoluteError).toBeLessThan(coarse.absoluteError);
    expect(fine.relativeErrorPercent).toBeLessThan(coarse.relativeErrorPercent);
  });

  it('verifies Volumetric AI Bridge simulation metrics (CT/MRI & NeRF)', () => {
    const sim = simulateVolumetricAiBridge(4.0, 8, 32);

    expect(sim.layers.length).toBe(8);
    expect(sim.totalVolume).toBeGreaterThan(0);
    expect(sim.totalVoxels).toBeGreaterThan(0);
    expect(sim.finalRenderedIntensity).toBeGreaterThan(0);

    // Check layer monotonicity and bounds
    for (const layer of sim.layers) {
      expect(layer.opacity).toBeGreaterThan(0);
      expect(layer.opacity).toBeLessThan(1);
      expect(layer.accumulatedTransmittance).toBeGreaterThan(0);
      expect(layer.accumulatedTransmittance).toBeLessThanOrEqual(1);
    }
  });
});
