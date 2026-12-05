import { describe, expect, it } from 'vitest';
import {
  solveOdeApplication,
  generateOdeApplicationGeometry,
} from './ode-applications';

describe('ODE Applications Math Core (Thomas 9.3)', () => {
  it('Model 1: solves constant-volume brine tank (Thomas 9.3 Ex. 1)', () => {
    // V = 100 L, r = 5 L/min, c_in = 0.2 kg/L, y0 = 10 kg
    const res = solveOdeApplication('brine-tank', 10, {}, 31);
    expect(res.steadyState).toBe(20); // 0.2 * 100 = 20 kg
    expect(res.timeConstant).toBe(20); // 100 / 5 = 20 min

    const p0 = res.points[0]!;
    expect(p0.t).toBe(0);
    expect(p0.yExact).toBe(10);

    // At t = 20 min: y(20) = 20 - 10*exp(-1) ~ 16.3212
    const pAt20 = res.points.find((p) => Math.abs(p.t - 20) < 1.0);
    expect(pAt20).toBeDefined();
    expect(pAt20!.yExact).toBeCloseTo(16.3212, 1);

    // As t -> 60, y -> 20 kg
    const lastP = res.points[res.points.length - 1]!;
    expect(lastP.yExact).toBeCloseTo(20, 0);
  });

  it('Model 2: solves Newton cooling law (Thomas 9.3 Ex. 3)', () => {
    // T_s = 20 °C, k = 0.05, T0 = 90 °C
    const res = solveOdeApplication('newton-cooling', 90, {}, 31);
    expect(res.steadyState).toBe(20);
    expect(res.timeConstant).toBe(20); // 1 / 0.05 = 20 min

    // At t = 20 min: T(20) = 20 + 70*exp(-1) ~ 45.7516 °C
    const pAt20 = res.points.find((p) => Math.abs(p.t - 20) < 1.0);
    expect(pAt20).toBeDefined();
    expect(pAt20!.yExact).toBeCloseTo(45.7516, 1);

    // Derivative at t=0: -0.05 * (90 - 20) = -3.5 °C/min
    expect(res.points[0]!.dy_dt).toBeCloseTo(-3.5, 2);
  });

  it('Model 3: solves series RL circuit (Thomas 9.3 Ex. 4)', () => {
    // L = 2 H, R = 10 Ohm, V_0 = 50 V, i0 = 0 A
    const res = solveOdeApplication('rl-circuit', 0, {}, 31);
    expect(res.steadyState).toBe(5.0); // 50 / 10 = 5.0 A
    expect(res.timeConstant).toBe(0.2); // 2 / 10 = 0.2 s

    // At t = 0.2 s (one time constant): i(0.2) = 5.0 * (1 - exp(-1)) ~ 3.1606 A
    const pAtTau = res.points.find((p) => Math.abs(p.t - 0.2) < 0.01);
    expect(pAtTau).toBeDefined();
    expect(pAtTau!.yExact).toBeCloseTo(3.1606, 2);
  });

  it('Model 4: solves variable volume accumulating tank', () => {
    // V(t) = 100 + 2t, y(0) = 10, y(50) = 90 kg
    const res = solveOdeApplication('variable-volume-tank', 10, {}, 51);
    const pAt50 = res.points[res.points.length - 1]!;
    expect(pAt50.t).toBe(50);
    expect(pAt50.yExact).toBeCloseTo(90, 1);
  });

  it('computes Physics-Informed / System Identification residual loss', () => {
    const res = solveOdeApplication('brine-tank', 10, {}, 21);
    expect(res.systemIdLoss).toBeGreaterThanOrEqual(0);
    expect(res.estimatedParam).toBeCloseTo(0.05, 3); // r/V = 5/100 = 0.05
  });

  it('generates synchronized visual geometry with valid SVG coordinates', () => {
    const res = solveOdeApplication('brine-tank', 10, {}, 31);
    const geom = generateOdeApplicationGeometry(res, 640, 360);

    expect(geom.viewBox).toBe('0 0 640 360');
    expect(geom.solutionPath).toContain('M ');
    expect(geom.steadyStateLineY).toBeGreaterThan(0);
    expect(geom.timeConstantLineX).toBeGreaterThan(0);
    expect(geom.sensorDots.length).toBeGreaterThan(5);
    expect(geom.axes.tTicks.length).toBeGreaterThanOrEqual(4);
    expect(geom.axes.yTicks.length).toBeGreaterThanOrEqual(4);
    expect(geom.initialPoint.yVal).toBe(10);
  });
});
