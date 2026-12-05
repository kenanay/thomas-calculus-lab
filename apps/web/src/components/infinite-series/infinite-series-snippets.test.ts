import { describe, expect, it } from 'vitest';
import { INFINITE_SERIES_SNIPPETS } from './infinite-series-snippets';

describe('Infinite Series Polyglot Snippets', () => {
  it('contains all 4 required languages with Kenan AY attribution and identical golden output', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = INFINITE_SERIES_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.expectedOutput).toContain('s_10 = 1.9980');
      expect(snippet.expectedOutput).toContain('S = 2.0000');
      expect(snippet.expectedOutput).toContain('s_10 = 0.9091');
    }
  });
});

