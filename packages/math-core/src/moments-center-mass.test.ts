import { describe, expect, it } from 'vitest';
import {
  calculateMomentsState,
  generatePlanarStrips,
  integrateMomentsSimpson,
  simulateRoboticsZmp,
} from './moments-center-mass';

describe('Moments and Centers of Mass Math Core (Thomas 6.6)', () => {
  it('Model 1: verifies the Golden Case parabolic lamina (Thomas 6.6 Example 3)', () => {
    // Parabola y = 4 - x^2 on [-2, 2]
    const state = calculateMomentsState('moments-parabola-symmetric', -2.0, 2.0, 0.0, 20);

    // Exact Area = 32 / 3 ~ 10.666667
    expect(state.exactAreaOrMass).toBeCloseTo(32 / 3, 6);

    // Exact Moment about y-axis = 0 (by symmetry) => xBar = 0
    expect(state.exactMomentY).toBeCloseTo(0.0, 6);
    expect(state.exactXBar).toBeCloseTo(0.0, 6);

    // Exact Moment about x-axis = 256 / 15 ~ 17.066667
    expect(state.exactMomentX).toBeCloseTo(256 / 15, 6);

    // Exact yBar = Mx / Area = (256/15) / (32/3) = 8/5 = 1.600000
    expect(state.exactYBar).toBeCloseTo(1.6, 6);

    // Theorem of Pappus Revolved Volume about x-axis: V = 2 * pi * yBar * Area = 512 * pi / 15 ~ 107.233029
    expect(state.exactPappusVolumeX).toBeCloseTo((512 * Math.PI) / 15, 5);

    // Probe at x = 0: top curve is apex y = 4.0
    expect(state.probeTopY).toBeCloseTo(4.0, 6);
  });

  it('Model 2: verifies semicircular lamina centroid y_bar = 4r / (3pi)', () => {
    // Semicircle y = sqrt(9 - x^2), r = 3 on [-3, 3]
    const state = calculateMomentsState('moments-semicircle', -3.0, 3.0, 0.0, 20);

    // Area = (1/2) * pi * 3^2 = 4.5 * pi ~ 14.137167
    expect(state.exactAreaOrMass).toBeCloseTo(4.5 * Math.PI, 5);

    // xBar = 0 (by symmetry)
    expect(state.exactXBar).toBeCloseTo(0.0, 6);

    // yBar = 4r / (3pi) = 4 / pi ~ 1.273240
    expect(state.exactYBar).toBeCloseTo(4.0 / Math.PI, 5);

    // Pappus revolving around x-axis forms a solid sphere of radius 3: V = (4/3)*pi*r^3 = 36*pi
    expect(state.exactPappusVolumeX).toBeCloseTo(36 * Math.PI, 5);
  });

  it('Model 3: verifies right triangular lamina centroid at (b/3, h/3)', () => {
    // Triangle y = 6 - 2x on [0, 3] => base = 3, height = 6
    const state = calculateMomentsState('moments-triangle', 0.0, 3.0, 1.0, 20);

    // Area = 1/2 * 3 * 6 = 9.0
    expect(state.exactAreaOrMass).toBeCloseTo(9.0, 6);

    // My = 9.0 => xBar = 9.0 / 9.0 = 1.0 (b/3)
    expect(state.exactMomentY).toBeCloseTo(9.0, 6);
    expect(state.exactXBar).toBeCloseTo(1.0, 6);

    // Mx = 18.0 => yBar = 18.0 / 9.0 = 2.0 (h/3)
    expect(state.exactMomentX).toBeCloseTo(18.0, 6);
    expect(state.exactYBar).toBeCloseTo(2.0, 6);

    // Pappus Cone Volume revolved about x-axis: V = 2 * pi * yBar * Area = 2 * pi * 2 * 9 = 36 * pi
    expect(state.exactPappusVolumeX).toBeCloseTo(36 * Math.PI, 5);
  });

  it('Model 4: verifies 1D non-uniform rod mass, moment and balance center', () => {
    // delta(x) = 1 + 3x^2 on [0, 2]
    const state = calculateMomentsState('moments-variable-rod', 0.0, 2.0, 1.0, 20);

    // M = [x + x^3]_0^2 = 2 + 8 = 10 kg
    expect(state.exactAreaOrMass).toBeCloseTo(10.0, 6);

    // M_0 = [x^2/2 + 3x^4/4]_0^2 = 2 + 12 = 14 kg*m
    expect(state.exactMomentY).toBeCloseTo(14.0, 6);

    // xBar = 14 / 10 = 1.40 m
    expect(state.exactXBar).toBeCloseTo(1.4, 6);
  });

  it('verifies Riemann vertical strips and Simpson numerical quadrature convergence', () => {
    const strips = generatePlanarStrips('moments-parabola-symmetric', -2.0, 2.0, 24);
    expect(strips.length).toBe(24);

    let approxArea = 0;
    let approxMx = 0;
    for (const s of strips) {
      approxArea += s.stripArea;
      approxMx += s.stripMx;
    }
    const approxYBar = approxMx / approxArea;

    // Riemann approximation should be within 0.05 of exact 1.6
    expect(Math.abs(approxYBar - 1.6)).toBeLessThan(0.05);

    // Simpson quadrature
    const simpson = integrateMomentsSimpson('moments-parabola-symmetric', -2.0, 2.0, 100);
    expect(simpson.area).toBeCloseTo(32 / 3, 5);
    expect(simpson.xBar).toBeCloseTo(0.0, 5);
    expect(simpson.yBar).toBeCloseTo(1.6, 5);
  });

  it('verifies AI Bridge: Humanoid Robotics Zero Moment Point (ZMP) simulation', () => {
    const sim = simulateRoboticsZmp(30, 0.20);

    expect(sim.timeSteps.length).toBe(31);
    expect(sim.supportPolygonMin).toBeCloseTo(-0.10, 3);
    expect(sim.supportPolygonMax).toBeCloseTo(0.10, 3);

    // Stabilized ZMP stays within safe boundary [-0.10, +0.10]
    expect(sim.isStabilizedSafe).toBe(true);
    expect(sim.stabilizedMaxAbsZmp).toBeLessThanOrEqual(0.10);

    // Uncompensated ZMP drifts outside causing tipping risk (> 0.10)
    expect(sim.isUncompensatedSafe).toBe(false);
    expect(sim.uncompensatedMaxAbsZmp).toBeGreaterThan(0.10);
  });
});
