import { describe, it, expect } from 'vitest';
import {
  SUBSTITUTION_POLYGLOT_SNIPPETS,
  SUBSTITUTION_GOLDEN_CASE,
} from './substitution-snippets';
import { calculateSubstitutionState } from '@calculus/math-core';

describe('Substitution Method Polyglot Snippets', () => {
  it('provides all 4 languages with non-empty code and Kenan AY attribution', () => {
    const langs: ('python' | 'typescript' | 'cpp' | 'rust')[] = [
      'python',
      'typescript',
      'cpp',
      'rust',
    ];
    for (const lang of langs) {
      const snippet = SUBSTITUTION_POLYGLOT_SNIPPETS[lang];
      expect(snippet.code).toContain('f(');
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('1.0');
      expect(snippet.filename).toBeTruthy();
    }
  });

  it('matches math-core calculation with golden case invariants', () => {
    const res = calculateSubstitutionState(
      'sub-poly-root',
      SUBSTITUTION_GOLDEN_CASE.x
    );

    expect(res.u).toBeCloseTo(SUBSTITUTION_GOLDEN_CASE.uAtX, 5);
    expect(res.integrandValue).toBeCloseTo(SUBSTITUTION_GOLDEN_CASE.integrandAtX, 5);
    expect(res.antiderivativeValue).toBeCloseTo(SUBSTITUTION_GOLDEN_CASE.antiderivativeAtX, 5);
  });
});
