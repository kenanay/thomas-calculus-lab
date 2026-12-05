import { describe, expect, it } from 'vitest';
import {
  calculateCylindricalShellState,
  CYLINDRICAL_SHELL_MODELS,
  generateCylindricalShellSlices,
  numericalIntegrateShellVolume,
  simulateLidarCylindricalGrid,
} from './cylindrical-shells';

describe('Cylindrical Shells Math Engine (Thomas 6.2)', () => {
  it('Golden Case: evaluates y = 2x^2 - x^3 on [0, 2] rotated about y-axis to exact 16*pi/5', () => {
    const model = CYLINDRICAL_SHELL_MODELS['shell-cubic-y-axis'];
    const exact = model.exactVolumeAnalytical(0, 2);
    const expected = (16 * Math.PI) / 5; // 10.05309649

    expect(exact).toBeCloseTo(expected, 6);

    const state = calculateCylindricalShellState('shell-cubic-y-axis', 0, 2, 1.0, 32);
    expect(state.exactVolume).toBeCloseTo(expected, 6);
    expect(state.numericalVolume).toBeCloseTo(expected, 4);

    // At x = 1.0: radius = 1, height = 2(1) - 1 = 1, dV = 2*pi*1*1 = 2*pi
    expect(state.probeRadius).toBeCloseTo(1.0, 6);
    expect(state.probeHeight).toBeCloseTo(1.0, 6);
    expect(state.probeCircumference).toBeCloseTo(2 * Math.PI, 6);
    expect(state.probeDifferentialVolume).toBeCloseTo(2 * Math.PI, 6);
  });

  it('Model 2: evaluates y = sqrt(x) on [0, 4] rotated about y-axis to exact 128*pi/5', () => {
    const model = CYLINDRICAL_SHELL_MODELS['shell-sqrt-y-axis'];
    const exact = model.exactVolumeAnalytical(0, 4);
    const expected = (128 * Math.PI) / 5; // 80.42477193

    expect(exact).toBeCloseTo(expected, 6);

    const num = numericalIntegrateShellVolume(model.radiusFn, model.heightFn, 0, 4, 300);
    expect(num).toBeCloseTo(expected, 3);
  });

  it('Model 3: evaluates y = sqrt(x) rotated about shifted line x = -1 to exact 544*pi/15', () => {
    const model = CYLINDRICAL_SHELL_MODELS['shell-shifted-axis'];
    const exact = model.exactVolumeAnalytical(0, 4);
    const expected = (544 * Math.PI) / 15; // 113.93509357

    expect(exact).toBeCloseTo(expected, 6);

    // Radius at x = 3 should be 3 - (-1) = 4
    expect(model.radiusFn(3)).toBeCloseTo(4.0, 6);
  });

  it('Model 4: evaluates dy-shells between x = y and x = y^2 rotated about x-axis to pi/6', () => {
    const model = CYLINDRICAL_SHELL_MODELS['shell-horizontal-dy'];
    const exact = model.exactVolumeAnalytical(0, 1);
    const expected = Math.PI / 6; // 0.52359878

    expect(exact).toBeCloseTo(expected, 6);
  });

  it('verifies discrete Riemann cylindrical shell sum convergence with increasing N', () => {
    const model = CYLINDRICAL_SHELL_MODELS['shell-cubic-y-axis'];
    const exact = (16 * Math.PI) / 5;

    const slices8 = generateCylindricalShellSlices(model.radiusFn, model.heightFn, 0, 2, 8);
    const sum8 = slices8.reduce((acc, s) => acc + s.volume, 0);

    const slices32 = generateCylindricalShellSlices(model.radiusFn, model.heightFn, 0, 2, 32);
    const sum32 = slices32.reduce((acc, s) => acc + s.volume, 0);

    const error8 = Math.abs(sum8 - exact);
    const error32 = Math.abs(sum32 - exact);

    expect(error32).toBeLessThan(error8);
    expect(error32).toBeLessThan(0.05);
  });

  it('simulates 3D LiDAR concentric cylindrical grid and memory savings', () => {
    const sim = simulateLidarCylindricalGrid(8, 36, 16);

    expect(sim.beamCountR).toBe(8);
    expect(sim.angularSectorsTheta).toBe(36);
    expect(sim.angularResolutionDeg).toBe(10);
    expect(sim.totalCylindricalCells).toBe(8 * 36 * 16); // 4608
    expect(sim.concentricRings.length).toBe(8);
    expect(sim.concentricRings[0]?.radiusMeters).toBeGreaterThan(0);
    expect(sim.memorySavingRatio).toBeGreaterThanOrEqual(1.0);
  });
});
