import { describe, it, expect } from 'vitest';
import {
  AUTONOMOUS_MODELS,
  solveAutonomousEquation,
  generateAutonomousGeometries,
} from './autonomous-equations';

describe('Thomas 9.4 Autonomous Differential Equations Math Engine', () => {
  it('Model 1 (Verhulst Logistic): correctly identifies equilibria, stability, inflection and golden value', () => {
    const result = solveAutonomousEquation('verhulst-logistic', 20);

    expect(result.model.id).toBe('verhulst-logistic');
    expect(result.equilibria).toHaveLength(2);

    const [eq0, eq100] = result.equilibria;
    expect(eq0!.y).toBe(0);
    expect(eq0!.stability).toBe('unstable');
    expect(eq0!.derivativeAtPoint).toBe(1.0); // f'(0) = r = 1.0 > 0

    expect(eq100!.y).toBe(100);
    expect(eq100!.stability).toBe('asymptotically-stable');
    expect(eq100!.derivativeAtPoint).toBe(-1.0); // f'(100) = -1.0 < 0

    expect(result.inflectionPoints).toEqual([50]); // y = K/2 = 50

    // Golden evaluation at t = 2.0: y(2.0) = 100 / (1 + 4 * e^(-2)) ≈ 64.8816
    const ptT2 = result.activeTrajectory.find((p) => Math.abs(p.t - 2.0) < 0.05);
    expect(ptT2).toBeDefined();
    expect(ptT2!.y).toBeCloseTo(64.8816, 2);

    // Initial derivative at y=20: dy/dt = 1 * 20 * (1 - 20/100) = 16.0
    expect(result.activeTrajectory[0]!.dy_dt).toBe(16.0);
  });

  it('Model 2 (Allee Threshold): divides extinction basin from carrying capacity survival', () => {
    // Under threshold: y0 = 25 < 30
    const resLow = solveAutonomousEquation('allee-threshold', 25, undefined, 50);
    const lastLow = resLow.activeTrajectory[resLow.activeTrajectory.length - 1];
    expect(lastLow!.y).toBeLessThan(25); // Drops toward 0

    // Above threshold: y0 = 45 > 30
    const resHigh = solveAutonomousEquation('allee-threshold', 45, undefined, 50);
    const lastHigh = resHigh.activeTrajectory[resHigh.activeTrajectory.length - 1];
    expect(lastHigh!.y).toBeGreaterThan(45); // Ascends toward 100

    expect(resHigh.equilibria).toHaveLength(3);
    const [extinction, threshold, capacity] = resHigh.equilibria;
    expect(extinction!.y).toBe(0);
    expect(extinction!.stability).toBe('asymptotically-stable');

    expect(threshold!.y).toBe(30);
    expect(threshold!.stability).toBe('unstable');

    expect(capacity!.y).toBe(100);
    expect(capacity!.stability).toBe('asymptotically-stable');
  });

  it('Model 3 (Terminal Velocity): converges asymptotically to v_term = 10 m/s', () => {
    const result = solveAutonomousEquation('terminal-velocity', 0);

    expect(result.equilibria).toHaveLength(1);
    const eq = result.equilibria[0];
    expect(eq!.y).toBe(10.0);
    expect(eq!.stability).toBe('asymptotically-stable');

    // Golden analytical check at t = 1.0: v(1.0) = 10 * tanh(0.98 * 1.0) ≈ 7.5307 m/s
    const ptT1 = result.activeTrajectory.find((p) => Math.abs(p.t - 1.0) < 0.05);
    expect(ptT1).toBeDefined();
    expect(ptT1!.y).toBeCloseTo(7.5307, 2);

    const lastPt = result.activeTrajectory[result.activeTrajectory.length - 1];
    expect(lastPt!.y).toBeCloseTo(10.0, 1);
  });

  it('Model 4 (Cubic Semi-Stable): detects semi-stable node at double root', () => {
    const result = solveAutonomousEquation('cubic-semi-stable', 1.0);

    expect(result.equilibria).toHaveLength(2);
    const [node, sink] = result.equilibria;
    expect(node!.y).toBe(2);
    expect(node!.stability).toBe('semi-stable');
    expect(node!.derivativeAtPoint).toBe(0);

    expect(sink!.y).toBe(4);
    expect(sink!.stability).toBe('asymptotically-stable');
    expect(sink!.derivativeAtPoint).toBe(-4);
  });

  it('Phase line and trajectory geometries are generated accurately', () => {
    const result = solveAutonomousEquation('verhulst-logistic', 20);
    const { phaseLine, trajectory } = generateAutonomousGeometries(result);

    // Phase line checks
    expect(phaseLine.width).toBe(90);
    expect(phaseLine.height).toBe(320);
    expect(phaseLine.axisX).toBe(45);
    expect(phaseLine.equilibriaMarkers).toHaveLength(2);
    expect(phaseLine.arrows.length).toBeGreaterThan(0);
    expect(phaseLine.activePointY).toBe(20);

    // Trajectory checks
    expect(trajectory.width).toBe(540);
    expect(trajectory.height).toBe(320);
    expect(trajectory.activePathD).toContain('M');
    expect(trajectory.activePathD).toContain('L');
    expect(trajectory.samplePaths.length).toBe(AUTONOMOUS_MODELS['verhulst-logistic'].sampleY0s.length);
    expect(trajectory.equilibriumLines).toHaveLength(2);
    expect(trajectory.inflectionLines).toHaveLength(1);
  });

  it('Optimization landscape analog correctly identifies attractors as local minima', () => {
    const result = solveAutonomousEquation('verhulst-logistic', 20);
    const { optimizationAnalog } = result;

    expect(optimizationAnalog.potentialFunctionLatex).toContain('\\nabla V(y)');
    expect(optimizationAnalog.localMinima).toEqual([100]); // Stable sink = local min
    expect(optimizationAnalog.saddleOrMaxima).toEqual([0]); // Unstable source = local max/saddle
  });
});
