import { describe, expect, it } from 'vitest';
import {
  solveLinearOde,
  computeLinearOdeAiMetrics,
  generateLinearOdeVisualGeometry,
} from './linear-differential-equations';

describe('Linear Differential Equations Math Core (Thomas 9.2)', () => {
  it('Model 1: solves constant-coefficient cooling/saturation ODE dy/dx + 2y = 4', () => {
    const res = solveLinearOde('constant-cooling', 0, 0, 21);
    expect(res.cConstant).toBe(-2);
    expect(res.steps.length).toBe(21);

    const step0 = res.steps[0]!;
    expect(step0.x).toBe(0);
    expect(step0.y).toBe(0);
    expect(step0.v).toBe(1);
    expect(step0.ySteady).toBe(2);
    expect(step0.yTransient).toBe(-2);

    // At x = 1: y(1) = 2 - 2*exp(-2) ~ 1.7293
    const stepAt1 = res.steps.find((s) => Math.abs(s.x - 1.0) < 0.05);
    expect(stepAt1).toBeDefined();
    expect(stepAt1!.y).toBeCloseTo(1.7293, 2);

    // As x -> 4, transient decays near 0 and y approaches steady-state 2
    const lastStep = res.steps[res.steps.length - 1]!;
    expect(lastStep.y).toBeCloseTo(2, 2);
    expect(Math.abs(lastStep.yTransient)).toBeLessThan(0.01);
  });

  it('Model 2: solves variable rational ODE x dy/dx - 3y = x^2 (Thomas 9.2 Ex. 2)', () => {
    // Initial condition y(1) = 1 -> C = 2 -> y(x) = 2x^3 - x^2
    const res = solveLinearOde('variable-rational', 1, 1, 31);
    expect(res.cConstant).toBe(2);

    // At x = 1: y(1) = 2(1)^3 - (1)^2 = 1
    const stepAt1 = res.steps.find((s) => Math.abs(s.x - 1.0) < 0.05);
    expect(stepAt1).toBeDefined();
    expect(stepAt1!.y).toBeCloseTo(1, 1);

    // At x = 2: y(2) = 2(8) - 4 = 12
    const stepAt2 = res.steps.find((s) => Math.abs(s.x - 2.0) < 0.05);
    expect(stepAt2).toBeDefined();
    expect(stepAt2!.y).toBeCloseTo(12, 1);
    expect(stepAt2!.v).toBeCloseTo(1 / 8, 3); // v(2) = 2^(-3) = 0.125
  });

  it('Model 3: solves harmonically driven system dy/dx + y = 2cos(x)', () => {
    // With y(0) = 1, C = 0 -> pure steady state sin(x) + cos(x)
    const resPure = solveLinearOde('harmonic-forcing', 0, 1, 41);
    expect(resPure.cConstant).toBe(0);

    const step0 = resPure.steps[0]!;
    expect(step0.y).toBe(1);
    expect(step0.yTransient).toBe(0);

    // With y(0) = 3, C = 2 -> y(x) = sin(x) + cos(x) + 2*exp(-x)
    const resTransient = solveLinearOde('harmonic-forcing', 0, 3, 41);
    expect(resTransient.cConstant).toBe(2);
    expect(resTransient.steps[0]!.y).toBe(3);
    expect(resTransient.steps[0]!.yTransient).toBe(2);
  });

  it('Model 4: solves Gaussian decay ODE dy/dx + 2xy = 4x (Thomas 9.2 Ex. 3)', () => {
    // With y(0) = 0 -> C = -2 -> y(x) = 2 - 2*exp(-x^2)
    const res = solveLinearOde('gaussian-decay', 0, 0, 31);
    expect(res.cConstant).toBe(-2);

    // At x = 1: y(1) = 2 - 2*exp(-1) ~ 1.2642
    const stepAt1 = res.steps.find((s) => Math.abs(s.x - 1.0) < 0.05);
    expect(stepAt1).toBeDefined();
    expect(stepAt1!.y).toBeCloseTo(1.2642, 2);
  });

  it('generates a 5-curve family of solutions for varied C', () => {
    const res = solveLinearOde('constant-cooling', 0, 1, 20);
    expect(res.familyCurves.length).toBe(5);
    res.familyCurves.forEach((curve) => {
      expect(curve.points.length).toBe(50);
    });
  });

  it('generates visual geometry with valid SVG coordinates and paths', () => {
    const res = solveLinearOde('constant-cooling', 0, 0, 21);
    const geom = generateLinearOdeVisualGeometry(res, 600, 360);

    expect(geom.viewBox).toBe('0 0 600 360');
    expect(geom.solutionPath).toContain('M ');
    expect(geom.transientPath).toContain('M ');
    expect(geom.steadyStatePath).toContain('M ');
    expect(geom.integratingFactorPath).toContain('M ');
    expect(geom.familyPaths.length).toBe(5);
    expect(geom.axes.xTicks.length).toBeGreaterThanOrEqual(4);
    expect(geom.axes.yTicks.length).toBeGreaterThanOrEqual(4);
    expect(geom.initialPoint.xVal).toBe(0);
    expect(geom.initialPoint.yVal).toBe(0);
  });

  it('computes AI / State Space Model bridge metrics with valid complexities', () => {
    const metrics = computeLinearOdeAiMetrics('constant-cooling');
    expect(metrics.continuousForm).toBe("h'(t) = -A(t)h(t) + B(t)x(t)");
    expect(metrics.associativeScanComplexity).toBe('O(\\log_2 L)');
    expect(metrics.recurrentSequentialComplexity).toBe('O(L)');
    expect(metrics.effectiveMemoryHalfLife).toBeGreaterThan(0);
    expect(metrics.stabilityCondition).toContain('Kararlı');
  });
});
