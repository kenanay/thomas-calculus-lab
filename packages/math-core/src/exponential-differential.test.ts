import { describe, expect, it } from 'vitest';
import {
  calculateDifferentialState,
  generateDifferentialSlopeField,
  simulateDifferentialAiBridge,
  simulateEulerSteps,
  CARBON_HALF_LIFE,
  CARBON_K
} from './exponential-differential';

describe('Thomas 7.2 Exponential Change and Separable Differential Equations (Math Core)', () => {
  it('Model 1 Golden Case: Carbon-14 half-life (5730 yrs) matches analytical percentages', () => {
    const state = calculateDifferentialState('diff-carbon-dating', 100, CARBON_HALF_LIFE, 5730);

    expect(state.halfLifeOrDoublingTime).toBe(5730);
    expect(CARBON_K).toBeCloseTo(-0.000120968, 8);

    // At t = 0: 100%
    const y0 = state.trajectory[0]!.y;
    expect(y0).toBeCloseTo(100, 5);

    // At t = 5730 (1 half-life): 50%
    expect(state.exactAtProbe).toBeCloseTo(50.0, 5);

    // Test 3 half-lives: 17190 years => 12.5%
    const state3 = calculateDifferentialState('diff-carbon-dating', 100, CARBON_HALF_LIFE, 17190);
    expect(state3.exactAtProbe).toBeCloseTo(12.5, 5);
  });

  it("Model 2: Newton's Law of Cooling approaches ambient room temperature", () => {
    // T_0 = 90°C, Ambient T_s = 20°C, k = 0.05
    const state = calculateDifferentialState('diff-newtons-cooling', 90, 20, 0);
    expect(state.exactAtProbe).toBe(90);

    // At t = 20 min: T(20) = 20 + 70 * exp(-1) ~ 45.751556°C
    const state20 = calculateDifferentialState('diff-newtons-cooling', 90, 20, 20);
    const expected = 20 + 70 * Math.exp(-1);
    expect(state20.exactAtProbe).toBeCloseTo(expected, 5);

    // As t -> 60 min, approaches ambient
    const state60 = calculateDifferentialState('diff-newtons-cooling', 90, 20, 60);
    expect(state60.exactAtProbe).toBeGreaterThan(20);
    expect(state60.exactAtProbe).toBeLessThan(25);
  });

  it('Model 3: Population growth doubles exactly every T_2 intervals', () => {
    // y_0 = 100, doubling time = 10 days
    const state0 = calculateDifferentialState('diff-population-growth', 100, 10, 0);
    expect(state0.exactAtProbe).toBe(100);

    const state10 = calculateDifferentialState('diff-population-growth', 100, 10, 10);
    expect(state10.exactAtProbe).toBeCloseTo(200, 5);

    const state30 = calculateDifferentialState('diff-population-growth', 100, 10, 30);
    expect(state30.exactAtProbe).toBeCloseTo(800, 5); // 100 * 2^3
  });

  it('Model 4: Separable ODE dy/dx = xy analytical solution matches exp(x^2 / 2)', () => {
    // y(0) = 1 => y(2) = exp(4/2) = exp(2) ~ 7.389056
    const state = calculateDifferentialState('diff-separable-ode', 1.0, 1.0, 2.0);
    const expected = Math.exp(2);
    expect(state.exactAtProbe).toBeCloseTo(expected, 5);
  });

  it('Slope field vectors and Euler numerical simulation converge to analytical trajectory', () => {
    const vectors = generateDifferentialSlopeField((_t, y) => -0.05 * y, 0.05, 0, 50, 0, 100, 10, 8);
    expect(vectors.length).toBe((10 + 1) * (8 + 1));
    expect(vectors[0]!.slope).toBeDefined();

    // Euler simulation with N=20 vs N=60 steps
    const euler20 = simulateEulerSteps((_t, y) => -0.05 * y, (t, y0) => y0 * Math.exp(-0.05 * t), 100, 0.05, 20, 20);
    const euler60 = simulateEulerSteps((_t, y) => -0.05 * y, (t, y0) => y0 * Math.exp(-0.05 * t), 100, 0.05, 20, 60);

    const err20 = euler20[euler20.length - 1]!.error;
    const err60 = euler60[euler60.length - 1]!.error;

    // Error decreases with more steps (smaller h)
    expect(err60).toBeLessThan(err20);
    expect(euler20.length).toBe(21);
  });

  it('AI Bridge: Exponential LR decay and Weight Decay ODE simulate continuous gradient flow', () => {
    const bridge = simulateDifferentialAiBridge(0.1, 0.05, 0.1, 20);

    expect(bridge.initialLr).toBe(0.1);
    expect(bridge.steps.length).toBe(21);

    // LR decays exponentially
    const firstStep = bridge.steps[0]!;
    const lastStep = bridge.steps[bridge.steps.length - 1]!;
    expect(firstStep.lrExp).toBe(0.1);
    expect(lastStep.lrExp).toBeLessThan(0.1);
    expect(lastStep.lrExp).toBeCloseTo(0.1 * Math.exp(-0.05 * 20), 6);

    // Weight norm with weight decay decreases exponentially
    expect(lastStep.weightNormWithDecay).toBeLessThan(firstStep.weightNormWithDecay);
    expect(lastStep.weightNormNoDecay).toBeGreaterThan(firstStep.weightNormNoDecay);
    expect(bridge.normReductionPercent).toBeGreaterThan(50);
  });
});
