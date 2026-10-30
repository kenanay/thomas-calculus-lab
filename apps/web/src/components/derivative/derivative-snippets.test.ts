import {describe, expect, it} from 'vitest';

import {
  DERIVATIVE_EXPECTED,
  DERIVATIVE_SNIPPETS
} from './derivative-snippets';

describe('Derivative at a Point Polyglot Snippets', () => {
  it('contains the five required language twins', () => {
    expect(DERIVATIVE_SNIPPETS.map(({language}) => language)).toEqual([
      'typescript',
      'python',
      'rust',
      'cpp',
      'c'
    ]);
  });

  it('documents the same derivative, secant slopes, corner case and AI loss gradient step in every language', () => {
    for (const snippet of DERIVATIVE_SNIPPETS) {
      const lower = snippet.code.toLowerCase();
      expect(lower).toContain('tangent');
      expect(lower).toMatch(/difference_?quotient/);
      expect(snippet.code).toContain('2.0');
      expect(snippet.code).toContain('y = 2x - 1');
      expect(snippet.code).toContain('0.5');
      expect(snippet.code).toContain('0.1');
      expect(snippet.code).toContain('0.001');
      expect(snippet.code).toContain('-0.01');
      expect(snippet.code).toContain('0.01');
      expect(snippet.code).toContain('5.0');
      expect(snippet.code).toContain('4.6');
      expect(snippet.code).toContain('3.56');
    }

    expect(DERIVATIVE_EXPECTED.exactDerivative).toBe(2.0);
    expect(DERIVATIVE_EXPECTED.cornerLeft).toBe(-1.0);
    expect(DERIVATIVE_EXPECTED.cornerRight).toBe(1.0);
    expect(DERIVATIVE_EXPECTED.updatedWeight).toBeCloseTo(4.6, 10);
    expect(DERIVATIVE_EXPECTED.updatedLoss).toBeCloseTo(3.56, 10);
  });
});
