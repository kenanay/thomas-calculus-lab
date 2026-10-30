import {describe, expect, it} from 'vitest';

import {
  evaluateComposition,
  evaluateTransformation,
  generateTransformedPlotSegments
} from './index';

describe('composition and transformation evaluator', () => {
  it('evaluates (f ∘ g)(x) correctly and respects domain restrictions', () => {
    // f(u) = sqrt(u), g(x) = square
    const res = evaluateComposition('square-root', 'square', 'f_after_g', -5);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.value.intermediateValue).toBe(25);
    expect(res.value.outputValue).toBe(5);
    expect(res.value.outputInsideDomain).toBe(true);
  });

  it('proves that composition is non-commutative: (f ∘ g) ≠ (g ∘ f)', () => {
    // f(u) = square, g(x) = sigmoid
    // At x = 0: g(0) = 0.5, f(g(0)) = 0.25
    const fAfterG = evaluateComposition('square', 'sigmoid', 'f_after_g', 0);
    expect(fAfterG.ok).toBe(true);
    if (!fAfterG.ok) return;
    expect(fAfterG.value.outputValue).toBeCloseTo(0.25);

    // g(f(0)) = g(0) = 0.5
    const gAfterF = evaluateComposition('square', 'sigmoid', 'g_after_f', 0);
    expect(gAfterF.ok).toBe(true);
    if (!gAfterF.ok) return;
    expect(gAfterF.value.outputValue).toBeCloseTo(0.5);

    expect(fAfterG.value.outputValue).not.toEqual(gAfterF.value.outputValue);
  });

  it('correctly flags domain failure when intermediate value is outside outer domain', () => {
    // f(u) = sqrt(u), g(x) = reciprocal
    // At x = -2: g(-2) = -0.5, f(-0.5) is outside domain
    const res = evaluateComposition('square-root', 'reciprocal', 'f_after_g', -2);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.value.intermediateValue).toBe(-0.5);
    expect(res.value.intermediateInsideDomain).toBe(true);
    expect(res.value.outputInsideDomain).toBe(false);
    expect(res.value.outputValue).toBeNull();
  });

  it('applies horizontal and vertical shifts to graph coordinates', () => {
    // f(x) = x^2, shifted by h = 2, k = 3
    const res = evaluateTransformation('square', 2, {a: 1, b: 1, h: 2, k: 3});
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.value.baseY).toBe(4); // 2^2
    expect(res.value.transformedY).toBe(3); // (2 - 2)^2 + 3 = 3

    const resOffset = evaluateTransformation('square', 3, {a: 1, b: 1, h: 2, k: 3});
    expect(resOffset.ok).toBe(true);
    if (!resOffset.ok) return;
    expect(resOffset.value.transformedY).toBe(4); // (3 - 2)^2 + 3 = 4
  });

  it('applies vertical scaling and reflection (negative a)', () => {
    // f(x) = x^2, a = -2, b = 1, h = 0, k = 0
    const res = evaluateTransformation('square', 3, {a: -2, b: 1, h: 0, k: 0});
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.value.baseY).toBe(9);
    expect(res.value.transformedY).toBe(-18);
  });

  it('rejects singular zero scaling factor b', () => {
    const res = evaluateTransformation('square', 1, {a: 1, b: 0, h: 0, k: 0});
    expect(res.ok).toBe(false);
    if (res.ok) return;
    expect(res.issues[0]?.code).toBe('SINGULAR');
  });

  it('generates continuous transformed curve segments', () => {
    const segments = generateTransformedPlotSegments('square', {a: 1, b: 1, h: 1, k: -2}, -4, 4);
    expect(segments.length).toBeGreaterThanOrEqual(1);
    expect(segments[0]!.length).toBeGreaterThan(10);
  });
});
