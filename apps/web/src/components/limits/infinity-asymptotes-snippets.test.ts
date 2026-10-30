import {describe, expect, it} from 'vitest';

import {
  INFINITY_ASYMPTOTE_EXPECTED,
  INFINITY_ASYMPTOTE_SNIPPETS
} from './infinity-asymptotes-snippets';

describe('infinity-asymptotes snippets', () => {
  it('contains the five required language twins', () => {
    expect(INFINITY_ASYMPTOTE_SNIPPETS.map(({language}) => language)).toEqual([
      'typescript', 'python', 'rust', 'cpp', 'c'
    ]);
  });

  it('documents the same asymptote and stable normalization case in every language', () => {
    for (const snippet of INFINITY_ASYMPTOTE_SNIPPETS) {
      const lower = snippet.code.toLowerCase();
      expect(lower).toContain('asymptote');
      expect(lower).toContain('softmax');
      expect(snippet.code).toContain('1000');
      expect(snippet.code).toContain('1.01020408');
      expect(snippet.code).toContain('0.66524096');
    }
    expect(INFINITY_ASYMPTOTE_EXPECTED.functionAt100).toBeCloseTo(1.01020408, 8);
    expect(INFINITY_ASYMPTOTE_EXPECTED.softmax.reduce((sum, value) => sum + value, 0)).toBeCloseTo(1, 7);
  });
});
