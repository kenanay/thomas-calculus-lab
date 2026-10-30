import {describe, expect, it} from 'vitest';
import {LIMIT_SNIPPETS} from './limit-snippets';

describe('Limit Laws and Stability Polyglot Snippets', () => {
  it('contains implementations in all 5 required languages', () => {
    const languages = LIMIT_SNIPPETS.map((s) => s.language);
    expect(languages).toEqual(['typescript', 'python', 'rust', 'cpp', 'c']);
  });

  it('all snippets feature naive vs stabilized limit computation and 0.05 limit', () => {
    for (const snippet of LIMIT_SNIPPETS) {
      expect(snippet.code.toLowerCase()).toContain('naive');
      expect(snippet.code.toLowerCase()).toContain('stabilized');
      expect(snippet.code).toContain('0.05');
      expect(snippet.code).toContain('100');
    }
  });
});
