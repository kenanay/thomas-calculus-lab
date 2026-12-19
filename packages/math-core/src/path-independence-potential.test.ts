import {describe, expect, it} from 'vitest';
import {
  evaluatePathIndependence,
  getPathIndModels
} from './path-independence-potential';

describe('VCA-003 · Thomas §16.3 Path Independence, Conservative Fields & Potentials', () => {
  it('exposes 4 canonical models (3 conservative, 1 non-conservative)', () => {
    const models = getPathIndModels();
    expect(models).toHaveLength(4);
    expect(models.filter((m) => m.isConservative)).toHaveLength(3);
    expect(models.filter((m) => !m.isConservative)).toHaveLength(1);
  });

  it('proves path independence W(C1) = W(C2) = f(B)-f(A) = 12 for polynomial conservative field', () => {
    const res = evaluatePathIndependence({
      modelId: 'thomas-ex1-polynomial-potential',
      bendB: 1.25,
      segments: 20
    });

    expect(res.isConservative).toBe(true);
    expect(res.potentialDiff).toBe(12);
    expect(res.exactPath1Work).toBe(12);
    expect(res.exactPath2Work).toBe(12);
    expect(Math.abs(res.approxPath1Work - 12)).toBeLessThan(0.02);
    expect(Math.abs(res.approxPath2Work - 12)).toBeLessThan(0.03);
    expect(Math.abs(res.approxLoopDiff)).toBeLessThan(0.02);
  });

  it('proves path independence W(C1) = W(C2) = 3 for exponential-trig conservative field', () => {
    const res = evaluatePathIndependence({
      modelId: 'thomas-ex2-exponential-trig-potential',
      bendB: 1,
      segments: 20
    });

    expect(res.isConservative).toBe(true);
    expect(res.potentialDiff).toBe(3);
    expect(Math.abs(res.approxPath1Work - 3)).toBeLessThan(0.01);
    expect(Math.abs(res.approxPath2Work - 3)).toBeLessThan(0.01);
  });

  it('exposes path dependence W1=2 vs W2=2-2b (nonzero closed-loop circulation) for non-conservative field', () => {
    const res = evaluatePathIndependence({
      modelId: 'thomas-ex3-nonconservative-curl',
      bendB: 1,
      segments: 20
    });

    expect(res.isConservative).toBe(false);
    expect(res.curlResidual).toBe(3);
    expect(res.potentialDiff).toBeNull();
    expect(res.exactPath1Work).toBeCloseTo(2, 10);
    expect(res.exactPath2Work).toBeCloseTo(0, 10);
    expect(res.exactLoopDiff).toBeCloseTo(2, 10);
    expect(Math.abs(res.approxPath2Work)).toBeLessThan(0.01);
    expect(Math.abs(res.approxLoopDiff - 2)).toBeLessThan(0.01);
  });

  it('verifies AI conservative energy landscape work E(A)-E(B) = -4 regardless of trajectory bend', () => {
    const res = evaluatePathIndependence({
      modelId: 'ai-energy-landscape-potential',
      bendB: -1,
      segments: 20
    });

    expect(res.isConservative).toBe(true);
    expect(res.potentialDiff).toBe(-4);
    expect(Math.abs(res.approxPath1Work - -4)).toBeLessThan(0.03);
    expect(Math.abs(res.approxPath2Work - -4)).toBeLessThan(0.03);
  });
});
