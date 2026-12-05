import { describe, expect, it } from 'vitest';
import { COMPARISON_TESTS_SNIPPETS } from './comparison-tests-snippets';

describe('Comparison Tests Polyglot Snippets', () => {
  it('contains all 4 required languages with Kenan AY attribution and identical golden output', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = COMPARISON_TESTS_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.expectedOutput).toContain('3.4164');
      expect(snippet.expectedOutput).toContain('2.0772');
    }
  });
});
