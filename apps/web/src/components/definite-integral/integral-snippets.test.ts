import { describe, it, expect } from 'vitest';
import {
  INTEGRAL_POLYGLOT_SNIPPETS,
  INTEGRAL_GOLDEN_CASE,
} from './integral-snippets';
import { calculateDefiniteIntegral } from '@calculus/math-core';

describe('Definite Integral Polyglot Snippets', () => {
  it('provides all 4 languages with non-empty code', () => {
    const langs: ('python' | 'typescript' | 'cpp' | 'rust')[] = [
      'python',
      'typescript',
      'cpp',
      'rust',
    ];
    for (const lang of langs) {
      const snippet = INTEGRAL_POLYGLOT_SNIPPETS[lang];
      expect(snippet.code).toContain('f(x)');
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('0.660000');
      expect(snippet.filename).toBeTruthy();
    }
  });

  it('matches math-core calculation with golden case invariants', () => {
    const res = calculateDefiniteIntegral(
      'polynomial-shifted',
      INTEGRAL_GOLDEN_CASE.a,
      INTEGRAL_GOLDEN_CASE.b,
      INTEGRAL_GOLDEN_CASE.n,
      'midpoint'
    );

    expect(res.riemannSum).toBeCloseTo(INTEGRAL_GOLDEN_CASE.midpointRiemannSum, 5);
    expect(res.exactNetIntegral).toBeCloseTo(INTEGRAL_GOLDEN_CASE.exactNetIntegral, 5);
    expect(res.exactTotalArea).toBeCloseTo(INTEGRAL_GOLDEN_CASE.exactTotalArea, 5);
    expect(res.averageValue).toBeCloseTo(INTEGRAL_GOLDEN_CASE.averageValue, 5);
  });
});
