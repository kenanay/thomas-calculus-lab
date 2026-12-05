import { describe, it, expect } from 'vitest';
import {
  PHASE_PLANE_MODELS,
  solvePhasePlaneSystem,
  generatePhasePlaneGeometries,
} from './phase-planes';

describe('Thomas 9.5 Systems of Equations and Phase Planes Math Engine', () => {
  it('Model 1 (Lotka-Volterra): identifies saddle (0,0) and neutral center (20,10), conserves Hamiltonian H(x,y)', () => {
    const result = solvePhasePlaneSystem('lotka-volterra', 10, 5, undefined, 120);

    expect(result.model.id).toBe('lotka-volterra');
    expect(result.equilibria).toHaveLength(2);

    const [eqOrigin, eqCenter] = result.equilibria;
    expect(eqOrigin!.x).toBe(0);
    expect(eqOrigin!.y).toBe(0);
    expect(eqOrigin!.stability).toBe('saddle');
    expect(eqOrigin!.determinant).toBe(-1.5); // -a * c = -1.5 < 0

    expect(eqCenter!.x).toBe(20); // c / d = 1.5 / 0.075 = 20
    expect(eqCenter!.y).toBe(10); // a / b = 1.0 / 0.1 = 10
    expect(eqCenter!.stability).toBe('neutral-center');
    expect(eqCenter!.trace).toBe(0);
    expect(eqCenter!.determinant).toBe(1.5); // a * c = 1.5 > 0

    // Initial rates at (10, 5): dx/dt = (1 - 0.5)*10 = 5.0, dy/dt = (-1.5 + 0.75)*5 = -3.75
    const pt0 = result.activeTrajectory[0]!;
    expect(pt0.x).toBe(10);
    expect(pt0.y).toBe(5);
    expect(pt0.dx_dt).toBe(5.0);
    expect(pt0.dy_dt).toBe(-3.75);
    expect(pt0.invariant).toBeCloseTo(3.8133, 3);

    // Conservation of Hamiltonian invariant along RK4 orbit
    const ptMid = result.activeTrajectory[20]!;
    expect(ptMid.invariant).toBeCloseTo(pt0.invariant, 2);

    // Golden check at t = 1.0 (index 10 since dt = 12/120 = 0.1)
    const ptT1 = result.activeTrajectory[10]!;
    expect(ptT1.t).toBeCloseTo(1.0, 4);
    expect(ptT1.x).toBeCloseTo(18.6349, 3);
    expect(ptT1.y).toBeCloseTo(3.1089, 3);
  });

  it('Model 2 (Competitive Species): converges to coexistence sink (4, 6)', () => {
    const result = solvePhasePlaneSystem('competitive-species', 2, 2, undefined, 100);

    expect(result.equilibria).toHaveLength(4);
    const coexistence = result.equilibria.find((e) => e.stability === 'stable-sink');
    expect(coexistence).toBeDefined();
    expect(coexistence!.x).toBe(4);
    expect(coexistence!.y).toBe(6);
    expect(coexistence!.trace).toBe(-20); // -2(4) - 2(6) = -20 < 0
    expect(coexistence!.determinant).toBe(72); // 3 * 4 * 6 = 72 > 0

    const lastPt = result.activeTrajectory[result.activeTrajectory.length - 1]!;
    expect(lastPt.x).toBeCloseTo(4.0, 1);
    expect(lastPt.y).toBeCloseTo(6.0, 1);
  });

  it('Model 3 (Damped Pendulum): spirals into bottom rest (0,0) with decreasing mechanical energy', () => {
    const result = solvePhasePlaneSystem('damped-pendulum', 2.0, 0.0, undefined, 100);

    expect(result.equilibria).toHaveLength(2);
    const [bottom, top] = result.equilibria;
    expect(bottom!.x).toBe(0);
    expect(bottom!.y).toBe(0);
    expect(bottom!.stability).toBe('spiral-sink');

    expect(top!.x).toBe(3.14);
    expect(top!.stability).toBe('saddle');

    // Energy should strictly decrease under damping gamma = 0.5 > 0
    const e0 = result.activeTrajectory[0]!.invariant;
    const eEnd = result.activeTrajectory[result.activeTrajectory.length - 1]!.invariant;
    expect(eEnd).toBeLessThan(e0);
  });

  it('Model 4 (Linear Spiral): classifies spiral sink when alpha < 0 and center when alpha = 0', () => {
    const resSink = solvePhasePlaneSystem('linear-spiral', 3, 2, { alpha: -0.3 });
    expect(resSink.equilibria[0]!.stability).toBe('spiral-sink');
    expect(resSink.equilibria[0]!.trace).toBe(-0.6);

    const resCenter = solvePhasePlaneSystem('linear-spiral', 3, 2, { alpha: 0 });
    expect(resCenter.equilibria[0]!.stability).toBe('neutral-center');
    expect(resCenter.equilibria[0]!.trace).toBe(0);
  });

  it('Generates synchronized phase plane and time series SVG geometries', () => {
    const result = solvePhasePlaneSystem('lotka-volterra', 10, 5);
    const { phasePlane, timeSeries } = generatePhasePlaneGeometries(result);

    expect(phasePlane.width).toBe(420);
    expect(phasePlane.height).toBe(320);
    expect(phasePlane.activeOrbitPathD).toContain('M');
    expect(phasePlane.activeOrbitPathD).toContain('L');
    expect(phasePlane.equilibriaMarkers).toHaveLength(2);
    expect(phasePlane.nullclineLines).toHaveLength(2);
    expect(phasePlane.arrows.length).toBe(99); // 11 x 9 grid
    expect(phasePlane. sampleOrbitPaths.length).toBe(
      PHASE_PLANE_MODELS['lotka-volterra'].sampleInitials.length
    );

    expect(timeSeries.width).toBe(420);
    expect(timeSeries.height).toBe(320);
    expect(timeSeries.xPathD).toContain('M');
    expect(timeSeries.yPathD).toContain('M');
  });

  it('AI Min-Max game analog identifies rotational limit cycle for Lotka-Volterra center', () => {
    const result = solvePhasePlaneSystem('lotka-volterra', 10, 5);
    expect(result.aiGameAnalog.convergenceRegime).toBe('limit-cycle');
    expect(result.aiGameAnalog.rotationalCurlMetric).toBe(1.0);
  });
});
