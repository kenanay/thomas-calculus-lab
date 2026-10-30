import {describe, expect, it} from 'vitest';
import {ONE_SIDED_SNIPPETS} from './one-sided-snippets';

describe('one-sided-snippets', () => {
  it('contains snippets for all 5 required languages', () => {
    const languages = ONE_SIDED_SNIPPETS.map((s) => s.language);
    expect(languages).toEqual(['typescript', 'python', 'rust', 'cpp', 'c']);
  });

  it('all snippets include Heaviside, Piecewise and ReLU calculations', () => {
    for (const snippet of ONE_SIDED_SNIPPETS) {
      const lower = snippet.code.toLowerCase();
      expect(lower).toContain('heaviside');
      expect(lower).toContain('piecewise');
      expect(lower).toContain('relu');
      expect(snippet.code.length).toBeGreaterThan(150);
    }
  });
});
