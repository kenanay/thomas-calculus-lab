import {describe, it, expect} from 'vitest';
import {
  SLOPE_FIELD_MODELS,
  generateSlopeFieldGrid,
  runEulerSimulation,
  computeNeuralOdeMetrics,
  generateSlopeFieldVisualGeometry
} from './slope-fields-euler';

describe('slope-fields-euler math core', () => {
  it('correctly calculates the canonical Exponential Growth golden case and demonstrates O(h) global error', () => {
    // Model 1: dy/dx = y, y(0) = 1, target x = 1
    const resH02 = runEulerSimulation('exponential', 0, 1, 1, 0.2);
    expect(resH02.steps).toHaveLength(6); // steps 0 to 5
    expect(resH02.steps[0]!.yNum).toBe(1);
    expect(resH02.steps[1]!.yNum).toBeCloseTo(1.2, 5);
    expect(resH02.steps[5]!.yNum).toBeCloseTo(2.48832, 5); // (1.2)^5
    expect(resH02.finalExact).toBeCloseTo(Math.E, 5);

    const errorH02 = resH02.globalAbsError;
    expect(errorH02).toBeCloseTo(Math.E - 2.48832, 4); // ~0.22996

    // Halve step size: h = 0.1
    const resH01 = runEulerSimulation('exponential', 0, 1, 1, 0.1);
    expect(resH01.steps).toHaveLength(11);
    expect(resH01.steps[10]!.yNum).toBeCloseTo(2.59374, 4); // (1.1)^10
    const errorH01 = resH01.globalAbsError;

    // Error with h=0.1 should be approximately half of h=0.2 (first order O(h) convergence)
    const errorRatio = errorH02 / errorH01;
    expect(errorRatio).toBeGreaterThan(1.7);
    expect(errorRatio).toBeLessThan(2.0);
  });

  it('correctly calculates the Linear Varying Field dy/dx = x + y', () => {
    // Model 2: dy/dx = x + y, y(0) = 1, exact = 2e^x - x - 1
    const res = runEulerSimulation('linear', 0, 1, 1, 0.2);
    expect(res.steps[0]!.yNum).toBe(1);
    expect(res.steps[1]!.x).toBeCloseTo(0.2, 5);
    expect(res.steps[1]!.yNum).toBeCloseTo(1.2, 5); // 1 + 0.2*(0 + 1)
    expect(res.steps[2]!.x).toBeCloseTo(0.4, 5);
    expect(res.steps[2]!.yNum).toBeCloseTo(1.48, 5); // 1.2 + 0.2*(0.2 + 1.2) = 1.48
    expect(res.steps[3]!.x).toBeCloseTo(0.6, 5);
    expect(res.steps[3]!.yNum).toBeCloseTo(1.856, 5); // 1.48 + 0.2*(0.4 + 1.48) = 1.856

    const exactAt1 = 2 * Math.E - 1 - 1; // 2e - 2 ~ 3.43656
    expect(res.finalExact).toBeCloseTo(exactAt1, 4);
  });

  it('correctly calculates Logistic Saturation model and maintains monotonic bounds', () => {
    // Model 3: dy/dx = y(1 - y), y(0) = 0.2, exact = 1 / (1 + 4e^-x)
    const res = runEulerSimulation('logistic', 0, 0.2, 4, 0.25);
    expect(res.steps[0]!.yNum).toBe(0.2);

    for (const step of res.steps) {
      expect(step.yNum).toBeGreaterThan(0);
      expect(step.yNum).toBeLessThan(1.2);
      expect(step.yExact).toBeGreaterThan(0);
      expect(step.yExact).toBeLessThan(1.0);
    }

    const exactAt4 = 1 / (1 + 4 * Math.exp(-4));
    expect(res.finalExact).toBeCloseTo(exactAt4, 4);
    expect(res.finalExact).toBeGreaterThan(0.92);
  });

  it('correctly evaluates Oscillatory Wave exact solution and boundary condition', () => {
    const model = SLOPE_FIELD_MODELS.wave;
    // exact for x0=0, y0=0: 0.5*(sin x + cos x - e^-x)
    expect(model.exact(0, 0, 0)).toBeCloseTo(0, 6);
    expect(model.exact(Math.PI / 2, 0, 0)).toBeCloseTo(
      0.5 * (1 + 0 - Math.exp(-Math.PI / 2)),
      5
    );

    const res = runEulerSimulation('wave', 0, 0, 3.14, 0.1);
    expect(res.steps[0]!.yNum).toBe(0);
    expect(res.isStiffOrDiverging).toBe(false);
  });

  it('generates uniform slope field grid segments with valid finite angles', () => {
    const segments = generateSlopeFieldGrid('exponential', [-1, 2], [0, 5], 10, 8);
    expect(segments.length).toBe(80);

    for (const seg of segments) {
      expect(Number.isFinite(seg.x)).toBe(true);
      expect(Number.isFinite(seg.y)).toBe(true);
      expect(Number.isFinite(seg.slope)).toBe(true);
      expect(Number.isFinite(seg.x1)).toBe(true);
      expect(Number.isFinite(seg.y1)).toBe(true);
      expect(Number.isFinite(seg.x2)).toBe(true);
      expect(Number.isFinite(seg.y2)).toBe(true);
      expect(seg.x2).toBeGreaterThanOrEqual(seg.x1);
    }
  });

  it('computes Neural ODE bridge metrics and stability correctly', () => {
    const sim = runEulerSimulation('exponential', 0, 1, 2, 0.2);
    const bridge = computeNeuralOdeMetrics(sim);

    expect(bridge.discreteSteps).toBe(10);
    expect(bridge.equivalentResNetLayers).toBe(10);
    expect(bridge.residualStepSize).toBe(0.2);
    expect(bridge.localTaylorResidualBound).toBeGreaterThan(0);
    expect(bridge.stabilityRegionFactor).toBeCloseTo(1.2, 4);
    expect(bridge.isStable).toBe(true);
  });

  it('generates synchronized SVG geometry with rounded coordinates and valid paths', () => {
    const sim = runEulerSimulation('linear', 0, 1, 2, 0.2);
    const geom = generateSlopeFieldVisualGeometry(sim, 600, 400, 30);

    expect(geom.viewBox).toBe('0 0 600 400');
    expect(geom.segments.length).toBeGreaterThan(50);
    expect(geom.eulerPoints.length).toBe(11);
    expect(geom.eulerPolylinePoints).toMatch(/^\d+(\.\d+)?,/);
    expect(geom.exactPathData).toMatch(/^M \d+(\.\d+)? \d+(\.\d+)?/);
    expect(geom.exactPathData).toContain('L');
    expect(Number.isFinite(geom.originSvg.cx)).toBe(true);
    expect(Number.isFinite(geom.originSvg.cy)).toBe(true);
  });
});
