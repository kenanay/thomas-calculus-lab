import { describe, expect, it } from 'vitest';
import { RATIO_ROOT_TESTS_SNIPPETS } from './ratio-root-tests-snippets';

describe('Ratio & Root Tests Polyglot Snippets', () => {
  it('contains all 4 required languages with Kenan AY attribution and identical golden output', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = RATIO_ROOT_TESTS_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.expectedOutput).toContain('6.3890');
      expect(snippet.expectedOutput).toContain('0.4762');
    }
  });
});

