import { describe, expect, it } from 'vitest';
import {
  evaluateMultivariableLimit,
  getMultivariableLimitModel,
  listMultivariableLimitModels
} from './multivariable-limits';

describe('multivariable-limits math-core (Thomas 14.2)', () => {
  it('lists all 4 canonical Thomas 14.2 multivariable limit models', () => {
    const models = listMultivariableLimitModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'two-path-rational-saddle',
      'parabolic-path-trap',
      'polar-squeeze-cubic',
      'radial-sinc-removable'
    ]);
  });

  it('detects Two-Path Test failure on 2xy/(x^2+y^2) along x-axis (0) vs y=x (1)', () => {
    const res = evaluateMultivariableLimit({
      modelId: 'two-path-rational-saddle',
      stepT: 0.5,
      slopeM: 1.0,
      activePath: 'line-y-eq-mx'
    });

    expect(res.limitExists).toBe(false);
    expect(res.limitValue).toBeNull();
    expect(res.activeValue).toBeCloseTo(1.0, 8);
    expect(res.activePathLimit).toBeCloseTo(1.0, 8);
    expect(res.maxPathLimitSpread).toBeCloseTo(1.0, 8);
  });

  it('demonstrates Thomas Ex. 4 parabolic-path trap where all linear rays -> 0 yet y = x^2 -> 1', () => {
    const lin = evaluateMultivariableLimit({
      modelId: 'parabolic-path-trap',
      stepT: 0.5,
      slopeM: 1.0,
      activePath: 'line-y-eq-mx'
    });
    expect(lin.limitExists).toBe(false);
    expect(lin.activeValue).toBeCloseTo(0.8, 8);
    expect(lin.activePathLimit).toBeCloseTo(0.0, 8);

    const para = evaluateMultivariableLimit({
      modelId: 'parabolic-path-trap',
      stepT: 0.5,
      slopeM: 1.0,
      activePath: 'parabola-y-eq-x2'
    });
    expect(para.activeValue).toBeCloseTo(1.0, 8);
    expect(para.activePathLimit).toBeCloseTo(1.0, 8);
    expect(para.maxPathLimitSpread).toBeCloseTo(1.0, 8);
  });

  it('verifies uniform polar squeeze bound |f(x,y)| <= 3r -> 0 on 3x^2 y/(x^2+y^2)', () => {
    const res = evaluateMultivariableLimit({
      modelId: 'polar-squeeze-cubic',
      stepT: 0.5,
      slopeM: 1.0,
      activePath: 'line-y-eq-mx'
    });

    expect(res.limitExists).toBe(true);
    expect(res.limitValue).toBe(0);
    expect(res.maxPathLimitSpread).toBe(0);
    expect(res.activeValue).toBeCloseTo(0.75, 8);
    expect(res.polarSqueezeBoundAtActive).toBeCloseTo(3 * Math.SQRT1_2, 6);
    expect(Math.abs(res.activeValue)).toBeLessThanOrEqual(
      res.polarSqueezeBoundAtActive ?? 0
    );
  });

  it('verifies radial sinc continuous extension L = 1 across all approach paths', () => {
    const res = evaluateMultivariableLimit({
      modelId: 'radial-sinc-removable',
      stepT: 0.5,
      slopeM: 1.0,
      activePath: 'line-y-eq-mx'
    });

    expect(res.limitExists).toBe(true);
    expect(res.limitValue).toBe(1);
    expect(res.maxPathLimitSpread).toBe(0);
    expect(res.activeValue).toBeCloseTo(Math.sin(0.5) / 0.5, 8);

    const para = res.paths.find((p) => p.pathId === 'parabola-y-eq-x2');
    expect(para?.valueAtStep).toBeCloseTo(Math.sin(0.3125) / 0.3125, 8);
    expect(para?.pathLimitAtOrigin).toBe(1);
  });

  it('clamps stepT and slopeM to model bounds and rejects non-finite inputs', () => {
    const spec = getMultivariableLimitModel('two-path-rational-saddle');
    const clamped = evaluateMultivariableLimit({
      modelId: 'two-path-rational-saddle',
      stepT: 99,
      slopeM: -99,
      activePath: 'line-y-eq-mx'
    });
    expect(clamped.stepT).toBe(spec.maxStepT);
    expect(clamped.slopeM).toBe(spec.minSlopeM);

    expect(() =>
      evaluateMultivariableLimit({
        modelId: 'two-path-rational-saddle',
        stepT: Number.NaN,
        slopeM: 1,
        activePath: 'x-axis'
      })
    ).toThrow(/finite/);
  });
});
