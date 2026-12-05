import { describe, expect, it } from 'vitest';
import {
  calculateSurfaceAreaState,
  generateFrustumBands,
  numericalIntegrateSurfaceArea,
  simulateMeshUvReconstruction,
  SURFACE_AREA_GOLDEN_CASE,
  SURFACE_AREA_MODELS,
} from './surface-area';

describe('Surface Area Math Engine (Thomas 6.4)', () => {
  it('Golden Case: evaluates y = 2√x on [1, 2] rotated about x-axis to exact analytical value', () => {
    const model = SURFACE_AREA_MODELS['surface-sqrt-x-axis'];
    const exact = model.exactSurfaceAnalytical(1, 2);
    const expected = SURFACE_AREA_GOLDEN_CASE.exactArea; // ~19.83707718

    expect(exact).toBeCloseTo(expected, 6);

    const state = calculateSurfaceAreaState('surface-sqrt-x-axis', 1, 2, 1.5, 30);
    expect(state.exactSurfaceArea).toBeCloseTo(expected, 6);
    expect(state.numericalSurfaceArea).toBeCloseTo(expected, 4);

    // At x = 1.5: radius = 2*sqrt(1.5), integrand = 4*pi*sqrt(2.5) ≈ 19.8691765
    expect(state.probeRadius).toBeCloseTo(2 * Math.sqrt(1.5), 6);
    expect(state.probeDifferentialArea).toBeCloseTo(4 * Math.PI * Math.sqrt(2.5), 6);
  });

  it('Model 2: evaluates cone lateral surface y = x on [0, 2] rotated about x-axis to 4√2 π', () => {
    const model = SURFACE_AREA_MODELS['surface-line-cone'];
    const exact = model.exactSurfaceAnalytical(0, 2);
    const expected = 4 * Math.SQRT2 * Math.PI; // ~17.77153175

    expect(exact).toBeCloseTo(expected, 6);

    const num = numericalIntegrateSurfaceArea(model.integrandFn, 0, 2, 200);
    expect(num).toBeCloseTo(expected, 4);
  });

  it('Model 3: evaluates paraboloid y = x² on [0, 1] rotated about y-axis to (π/6)(5√5 - 1)', () => {
    const model = SURFACE_AREA_MODELS['surface-parabola-y-axis'];
    const exact = model.exactSurfaceAnalytical(0, 1);
    const expected = (Math.PI / 6) * (5 * Math.sqrt(5) - 1); // ~5.33041382

    expect(exact).toBeCloseTo(expected, 6);

    const num = numericalIntegrateSurfaceArea(model.integrandFn, 0, 1, 200);
    expect(num).toBeCloseTo(expected, 4);
  });

  it('Model 4: evaluates Gabriel\'s Horn y = 1/x on [1, 4] rotated about x-axis', () => {
    const model = SURFACE_AREA_MODELS['surface-gabriel-horn'];
    const exact = model.exactSurfaceAnalytical(1, 4);

    // S > 2*pi*ln(4) ≈ 8.71779788
    const lowerBound = 2 * Math.PI * Math.log(4);
    expect(exact).toBeGreaterThan(lowerBound);
  });

  it('verifies discrete frustum conical band convergence with increasing N', () => {
    const model = SURFACE_AREA_MODELS['surface-sqrt-x-axis'];
    const exact = model.exactSurfaceAnalytical(1, 2);

    const bands4 = generateFrustumBands(model, 1, 2, 4);
    const sum4 = bands4.reduce((acc, b) => acc + b.bandArea, 0);

    const bands16 = generateFrustumBands(model, 1, 2, 16);
    const sum16 = bands16.reduce((acc, b) => acc + b.bandArea, 0);

    const bands64 = generateFrustumBands(model, 1, 2, 64);
    const sum64 = bands64.reduce((acc, b) => acc + b.bandArea, 0);

    expect(Math.abs(exact - sum16)).toBeLessThan(Math.abs(exact - sum4));
    expect(Math.abs(exact - sum64)).toBeLessThan(Math.abs(exact - sum16));
    expect(Math.abs(exact - sum64)).toBeLessThan(0.01);
  });

  it('simulates 3D computer graphics mesh UV area and radiance flux', () => {
    const sim = simulateMeshUvReconstruction(16, 24);

    expect(sim.faceCount).toBe(16 * 24 * 2);
    expect(sim.totalMeshArea).toBeCloseTo(SURFACE_AREA_GOLDEN_CASE.exactArea, 1);
    expect(sim.radianceFluxWatts).toBeGreaterThan(0);
    expect(sim.vertexRings.length).toBe(17);
  });
});
