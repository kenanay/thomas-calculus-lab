import { describe, expect, it } from 'vitest';
import { INTEGRAL_TEST_SNIPPETS } from './integral-test-snippets';

describe('Integral Test Polyglot Snippets', () => {
  it('contains all 4 required languages with Kenan AY attribution and identical golden output', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = INTEGRAL_TEST_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.expectedOutput).toContain('s_10 = 1.5498');
      expect(snippet.expectedOutput).toContain('1.6407 <= S <= 1.6498');
    }
  });
});

