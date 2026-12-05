import { describe, expect, it } from 'vitest';
import {
  ARC_LENGTH_GOLDEN_CASE,
  ARC_LENGTH_MODELS,
  calculateArcLengthState,
  generatePolygonChords,
  numericalIntegrateArcLength,
  simulateRobotTrajectoryParameterization,
} from './arc-length';

describe('Arc Length Math Engine (Thomas 6.3)', () => {
  it('Golden Case: evaluates y = (4√2/3) x^(3/2) - 1 on [0, 1] to exact 13/6', () => {
    const model = ARC_LENGTH_MODELS['arc-power-three-halves'];
    const exact = model.exactLengthAnalytical(0, 1);
    const expected = ARC_LENGTH_GOLDEN_CASE.exactLength; // 13 / 6 = 2.1666666666666665

    expect(exact).toBeCloseTo(expected, 6);

    const state = calculateArcLengthState('arc-power-three-halves', 0, 1, 0.5, 30);
    expect(state.exactLength).toBeCloseTo(expected, 6);
    expect(state.numericalLength).toBeCloseTo(expected, 5);

    // At x = 0.5: dy/dx = 2*sqrt(2)*sqrt(0.5) = 2, 1 + (y')^2 = 1 + 4 = 5, sqrt(5) ≈ 2.236067977
    expect(state.probeDerivative).toBeCloseTo(2.0, 6);
    expect(state.probeIntegrand).toBeCloseTo(Math.sqrt(5), 6);
  });

  it('Model 2: evaluates x = y^3/3 + 1/(4y) on [1, 3] (dy-integral) to exact 53/6', () => {
    const model = ARC_LENGTH_MODELS['arc-rational-dy'];
    const exact = model.exactLengthAnalytical(1, 3);
    const expected = 53 / 6; // 8.833333333333334

    expect(exact).toBeCloseTo(expected, 6);

    const num = numericalIntegrateArcLength(model.integrandFn, 1, 3, 200);
    expect(num).toBeCloseTo(expected, 4);
  });

  it('Model 3: evaluates y = x^3/6 + 1/(2x) on [1, 2] to exact 17/12', () => {
    const model = ARC_LENGTH_MODELS['arc-rational-dx'];
    const exact = model.exactLengthAnalytical(1, 2);
    const expected = 17 / 12; // 1.4166666666666667

    expect(exact).toBeCloseTo(expected, 6);

    const num = numericalIntegrateArcLength(model.integrandFn, 1, 2, 200);
    expect(num).toBeCloseTo(expected, 4);
  });

  it('Model 4: evaluates parabola y = x^2 on [0, 1] to exact analytical value', () => {
    const model = ARC_LENGTH_MODELS['arc-parabola-polygon'];
    const exact = model.exactLengthAnalytical(0, 1);
    const expected = Math.sqrt(5) / 2 + 0.25 * Math.log(2 + Math.sqrt(5)); // ~1.4789428575

    expect(exact).toBeCloseTo(expected, 6);

    const num = numericalIntegrateArcLength(model.integrandFn, 0, 1, 300);
    expect(num).toBeCloseTo(expected, 4);
  });

  it('verifies polygonal chord lower-bound inequality and convergence (S_N <= L)', () => {
    const model = ARC_LENGTH_MODELS['arc-parabola-polygon'];
    const exact = model.exactLengthAnalytical(0, 1);

    const chords2 = generatePolygonChords(model, 0, 1, 2);
    const sum2 = chords2.reduce((acc, c) => acc + c.chordLength, 0);

    const chords10 = generatePolygonChords(model, 0, 1, 10);
    const sum10 = chords10.reduce((acc, c) => acc + c.chordLength, 0);

    const chords50 = generatePolygonChords(model, 0, 1, 50);
    const sum50 = chords50.reduce((acc, c) => acc + c.chordLength, 0);

    // Strict sub-additive chord property on convex curve: sum2 < sum10 < sum50 <= exact
    expect(sum2).toBeLessThan(sum10);
    expect(sum10).toBeLessThan(sum50);
    expect(sum50).toBeLessThanOrEqual(exact);
    expect(exact - sum50).toBeLessThan(0.001);
  });

  it('simulates robotics spline arc-length parameterization and speed smoothing', () => {
    const sim = simulateRobotTrajectoryParameterization(20, 1.5);

    expect(sim.totalLength).toBeGreaterThan(10);
    expect(sim.waypoints.length).toBe(21);
    expect(sim.unparameterizedSpeedVariation).toBeGreaterThan(0);
    expect(sim.parameterizationJerkReductionPercent).toBeGreaterThan(20);

    // Verify monotonicity of cumulative arc length s
    for (let i = 1; i < sim.waypoints.length; i++) {
      const curr = sim.waypoints[i];
      const prev = sim.waypoints[i - 1];
      expect(curr).toBeDefined();
      expect(prev).toBeDefined();
      if (curr && prev) {
        expect(curr.s).toBeGreaterThan(prev.s);
      }
    }
  });
});
