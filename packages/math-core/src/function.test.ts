import {describe, expect, it} from 'vitest';

import {
  evaluateRelation,
  FUNCTION_CATALOG,
  generatePlotSegments
} from './index';

describe('function and relation evaluator', () => {
  it('evaluates f(x) = x^2 across positive and negative reals', () => {
    const resPos = evaluateRelation('square', 3);
    expect(resPos.ok).toBe(true);
    if (!resPos.ok) return;
    expect(resPos.value.outputsY).toEqual([9]);
    expect(resPos.value.isInsideDomain).toBe(true);
    expect(resPos.value.isFunction).toBe(true);

    const resNeg = evaluateRelation('square', -4);
    expect(resNeg.ok).toBe(true);
    if (!resNeg.ok) return;
    expect(resNeg.value.outputsY).toEqual([16]);
  });

  it('enforces natural domain for f(x) = sqrt(x) and flags negative inputs', () => {
    const valid = evaluateRelation('square-root', 9);
    expect(valid.ok).toBe(true);
    if (!valid.ok) return;
    expect(valid.value.outputsY).toEqual([3]);
    expect(valid.value.isInsideDomain).toBe(true);

    const invalid = evaluateRelation('square-root', -1);
    expect(invalid.ok).toBe(true);
    if (!invalid.ok) return;
    expect(invalid.value.isInsideDomain).toBe(false);
    expect(invalid.value.outputsY).toEqual([]);
    expect(invalid.value.noteKey).toBe('function.outsideDomain');
  });

  it('identifies division by zero for f(x) = 1/x', () => {
    const valid = evaluateRelation('reciprocal', 2);
    expect(valid.ok).toBe(true);
    if (!valid.ok) return;
    expect(valid.value.outputsY).toEqual([0.5]);

    const zero = evaluateRelation('reciprocal', 0);
    expect(zero.ok).toBe(true);
    if (!zero.ok) return;
    expect(zero.value.isInsideDomain).toBe(false);
    expect(zero.value.noteKey).toBe('function.divisionByZero');
  });

  it('evaluates AI activation functions correctly', () => {
    const reluNeg = evaluateRelation('relu', -7);
    expect(reluNeg.ok).toBe(true);
    if (!reluNeg.ok) return;
    expect(reluNeg.value.outputsY).toEqual([0]);

    const reluPos = evaluateRelation('relu', 4.5);
    expect(reluPos.ok).toBe(true);
    if (!reluPos.ok) return;
    expect(reluPos.value.outputsY).toEqual([4.5]);

    const sigZero = evaluateRelation('sigmoid', 0);
    expect(sigZero.ok).toBe(true);
    if (!sigZero.ok) return;
    expect(sigZero.value.outputsY).toEqual([0.5]);
  });

  it('fails vertical line test for circle relation with two intersections', () => {
    const res = evaluateRelation('circle', 0);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.value.isFunction).toBe(false);
    expect(res.value.outputsY).toHaveLength(2);
    expect(res.value.outputsY[0]).toBeCloseTo(2);
    expect(res.value.outputsY[1]).toBeCloseTo(-2);
    expect(res.value.intersections).toEqual([
      {x: 0, y: 2},
      {x: 0, y: -2}
    ]);
  });

  it('generates disconnected plot segments across asymptotes or arcs', () => {
    const reciprocalSegments = generatePlotSegments('reciprocal', -4, 4);
    expect(reciprocalSegments.length).toBe(2);

    const circleSegments = generatePlotSegments('circle', -3, 3);
    expect(circleSegments.length).toBe(2);

    const squareSegments = generatePlotSegments('square', -3, 3);
    expect(squareSegments.length).toBe(1);
    expect(squareSegments[0]!.length).toBeGreaterThan(10);
  });

  it('contains full bilingual domain and range descriptions in catalog', () => {
    const catalog = FUNCTION_CATALOG;
    expect(catalog['semi-circle'].domainDescription.tr).toBe('[-2, 2]');
    expect(catalog['semi-circle'].rangeDescription.tr).toBe('[0, 2]');
    expect(catalog['semi-circle'].sourceSection).toContain('Thomas §1.1');
  });
});
