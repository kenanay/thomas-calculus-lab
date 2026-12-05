/**
 * curvature.test.ts
 * Tests for Thomas §13.4 Curvature and Normal Vectors
 * Developer: Kenan AY
 */

import { describe, it, expect } from 'vitest';
import { getCurvatureModel, listCurvatureModels, evaluateCurvature } from './curvature';

describe('curvature (Thomas §13.4)', () => {
  it('lists all models', () => {
    const models = listCurvatureModels();
    expect(models.length).toBe(4);
    const ids = models.map((m) => m.id);
    expect(ids).toContain('helix-345');
    expect(ids).toContain('circle');
    expect(ids).toContain('twisted-cubic');
    expect(ids).toContain('conical-spiral');
  });

  it('throws for unknown model', () => {
    expect(() => getCurvatureModel('unknown')).toThrow(/Unknown curvature model/);
  });

  it('computes constant curvature for 3-4-5 helix: κ = 3/25 = 0.12', () => {
    const res = evaluateCurvature('helix-345', Math.PI / 2);
    expect(res.exactCurvature).toBeCloseTo(3 / 25, 6);
    expect(res.curvature).toBeCloseTo(3 / 25, 4); // numerical should match
    expect(res.speed).toBeCloseTo(5, 6); // |v| = √(9+16) = 5
    expect(res.radiusOfCurvature).toBeCloseTo(25 / 3, 3);
  });

  it('computes constant curvature for circle R=5: κ = 1/5 = 0.2', () => {
    const res = evaluateCurvature('circle', Math.PI / 4);
    expect(res.exactCurvature).toBeCloseTo(1 / 5, 6);
    expect(res.curvature).toBeCloseTo(1 / 5, 4);
    expect(res.speed).toBeCloseTo(5, 6);
    expect(res.radiusOfCurvature).toBeCloseTo(5, 3);
  });

  it('verifies unit tangent is normalized', () => {
    const res = evaluateCurvature('twisted-cubic', 1.0);
    const T = res.unitTangent;
    const norm = Math.sqrt(T[0] * T[0] + T[1] * T[1] + T[2] * T[2]);
    expect(norm).toBeCloseTo(1.0, 6);
  });

  it('verifies unit normal is normalized (when non-zero)', () => {
    const res = evaluateCurvature('helix-345', 1.0);
    const N = res.unitNormal;
    const norm = Math.sqrt(N[0] * N[0] + N[1] * N[1] + N[2] * N[2]);
    expect(norm).toBeCloseTo(1.0, 4);
  });

  it('verifies T ⊥ N (dot product ≈ 0)', () => {
    const res = evaluateCurvature('helix-345', 1.5);
    const T = res.unitTangent;
    const N = res.unitNormal;
    const dot = T[0] * N[0] + T[1] * N[1] + T[2] * N[2];
    expect(Math.abs(dot)).toBeLessThan(1e-3);
  });

  it('computes variable curvature for twisted cubic', () => {
    const res0 = evaluateCurvature('twisted-cubic', 0);
    const res1 = evaluateCurvature('twisted-cubic', 1.0);
    // At t=0, r=(0,0,0), v=(1,0,0), a=(0,2,0) → κ = |v×a|/|v|³ = 2/1 = 2
    expect(res0.curvature).toBeCloseTo(2.0, 3);
    // At t=1, v=(1,2,2), a=(0,2,4), |v|=3, v×a=(4,-4,2), |v×a|=6, κ=6/27=2/9≈0.222
    expect(res1.curvature).toBeCloseTo(2 / 9, 2);
  });

  it('computes osculating circle center', () => {
    const res = evaluateCurvature('circle', 0);
    // Circle centered at origin, at t=0: r=(5,0,0), T=(-0,1,0), N=(-1,0,0), ρ=5
    // Center = r + ρN = (5,0,0) + 5*(-1,0,0) = (0,0,0)
    expect(res.osculatingCircleCenter[0]).toBeCloseTo(0, 1);
    expect(res.osculatingCircleCenter[1]).toBeCloseTo(0, 1);
    expect(res.osculatingCircleCenter[2]).toBeCloseTo(0, 1);
  });

  it('clamps parameter t to model range', () => {
    const model = getCurvatureModel('helix-345');
    const res = evaluateCurvature('helix-345', 999);
    expect(res.t).toBe(model.maxT);
  });

  it('throws for non-finite t', () => {
    expect(() => evaluateCurvature('helix-345', NaN)).toThrow(/finite/);
    expect(() => evaluateCurvature('helix-345', Infinity)).toThrow(/finite/);
  });

  it('handles conical spiral curvature (variable)', () => {
    const res = evaluateCurvature('conical-spiral', 0.5);
    expect(res.curvature).toBeGreaterThan(0);
    expect(res.radiusOfCurvature).toBeGreaterThan(0);
    expect(Number.isFinite(res.curvature)).toBe(true);
  });
});
