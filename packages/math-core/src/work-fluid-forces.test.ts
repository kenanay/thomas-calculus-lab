import { describe, expect, it } from 'vitest';
import {
  calculateWorkFluidState,
  generateWorkSlices,
  numericalIntegrateWorkFluid,
  simulatePinnEnergyConservation,
  WORK_FLUID_GOLDEN_CASE,
  WORK_FLUID_MODELS,
} from './work-fluid-forces';

describe('Work and Fluid Forces Math Engine (Thomas 6.5)', () => {
  it('Golden Case: evaluates spring work for F(x)=800x on [0.05, 0.08] to exact 1.56 J', () => {
    const model = WORK_FLUID_MODELS['work-spring-hooke'];
    const exact = model.exactIntegralAnalytical(0.05, 0.08);
    const expected = WORK_FLUID_GOLDEN_CASE.exactWorkJoules; // 1.56 J

    expect(exact).toBeCloseTo(expected, 6);

    const state = calculateWorkFluidState('work-spring-hooke', 0.05, 0.08, 0.065, 20);
    expect(state.exactValue).toBeCloseTo(expected, 6);
    expect(state.numericalValue).toBeCloseTo(expected, 6);

    // Midpoint Riemann sum approximation converges closely
    expect(state.sliceSumValue).toBeCloseTo(expected, 3);
    expect(state.sliceError).toBeLessThan(0.005);
  });

  it('Model 2: evaluates cylindrical tank pumping work to 627200 π ≈ 1970406.91 J', () => {
    const model = WORK_FLUID_MODELS['work-tank-cylindrical'];
    const exact = model.exactIntegralAnalytical(0, 4);
    const expected = 627200 * Math.PI; // ≈ 1970406.91

    expect(exact).toBeCloseTo(expected, 2);

    const num = numericalIntegrateWorkFluid(model.integrandFn, 0, 4, 200);
    expect(num).toBeCloseTo(expected, 2);

    const state = calculateWorkFluidState('work-tank-cylindrical', 0, 4, 2.0, 30);
    expect(state.exactValue).toBeCloseTo(expected, 2);
    expect(state.sliceError).toBeLessThan(100);
  });

  it('Model 3: evaluates hydrostatic force on vertical plate [1, 3] to 156800 N (156.8 kN)', () => {
    const model = WORK_FLUID_MODELS['force-dam-vertical'];
    const exact = model.exactIntegralAnalytical(1, 3);
    const expected = 156800; // N

    expect(exact).toBeCloseTo(expected, 6);

    const num = numericalIntegrateWorkFluid(model.integrandFn, 1, 3, 200);
    expect(num).toBeCloseTo(expected, 4);

    const state = calculateWorkFluidState('force-dam-vertical', 1, 3, 2.0, 20);
    expect(state.exactValue).toBeCloseTo(expected, 4);
    expect(state.sliceSumValue).toBeCloseTo(expected, 2);
  });

  it('Model 4: evaluates hauling 50m cable to 24500 J (24.5 kJ)', () => {
    const model = WORK_FLUID_MODELS['work-cable-hauling'];
    const exact = model.exactIntegralAnalytical(0, 50);
    const expected = 24500; // J

    expect(exact).toBeCloseTo(expected, 6);

    const state = calculateWorkFluidState('work-cable-hauling', 0, 50, 25, 25);
    expect(state.exactValue).toBeCloseTo(expected, 6);
    expect(state.sliceSumValue).toBeCloseTo(expected, 1);
  });

  it('Riemann slices converge monotonically as N increases', () => {
    const model = WORK_FLUID_MODELS['work-spring-hooke'];
    const exact = model.exactIntegralAnalytical(0.05, 0.08);

    const slicesN4 = generateWorkSlices(model, 0.05, 0.08, 4);
    const sumN4 = slicesN4.reduce((acc, s) => acc + s.sliceValue, 0);

    const slicesN20 = generateWorkSlices(model, 0.05, 0.08, 20);
    const sumN20 = slicesN20.reduce((acc, s) => acc + s.sliceValue, 0);

    expect(Math.abs(exact - sumN20)).toBeLessThan(Math.abs(exact - sumN4) + 1e-12);
  });

  it('PINN energy simulation verifies Hamiltonian preservation vs unconstrained drift', () => {
    const sim = simulatePinnEnergyConservation(24, 4.0);
    expect(sim.timeSteps.length).toBe(25);
    expect(sim.trueHamiltonianEnergy[0]).toBeCloseTo(2.56, 2);
    expect(sim.energyDriftPercentPinn).toBeLessThan(1.0); // < 1% drift
    expect(sim.energyDriftPercentUnconstrained).toBeGreaterThan(5.0); // > 5% unconstrained drift
  });
});
