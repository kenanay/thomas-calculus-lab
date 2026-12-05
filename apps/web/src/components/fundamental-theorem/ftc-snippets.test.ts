import { describe, it, expect } from 'vitest';
import {
  FTC_POLYGLOT_SNIPPETS,
  FTC_GOLDEN_CASE,
} from './ftc-snippets';
import { calculateFTCState } from '@calculus/math-core';

describe('Fundamental Theorem of Calculus Polyglot Snippets', () => {
  it('provides all 4 languages with non-empty code and Kenan AY attribution', () => {
    const langs: ('python' | 'typescript' | 'cpp' | 'rust')[] = [
      'python',
      'typescript',
      'cpp',
      'rust',
    ];
    for (const lang of langs) {
      const snippet = FTC_POLYGLOT_SNIPPETS[lang];
      expect(snippet.code).toContain('f(');
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('2.0');
      expect(snippet.filename).toBeTruthy();
    }
  });

  it('matches math-core calculation with golden case invariants', () => {
    const res = calculateFTCState(
      'ftc-parabola-accum',
      FTC_GOLDEN_CASE.x
    );

    expect(res.accumulationValue).toBeCloseTo(FTC_GOLDEN_CASE.accumulationAtX, 5);
    expect(res.analyticalDerivative).toBeCloseTo(FTC_GOLDEN_CASE.derivativeAtX, 5);
    expect(res.ftc2Integral).toBeCloseTo(FTC_GOLDEN_CASE.ftc2Integral, 5);
  });
});
