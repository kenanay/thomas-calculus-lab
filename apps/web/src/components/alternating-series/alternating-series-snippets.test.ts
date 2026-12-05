import { describe, expect, it } from 'vitest';
import { ALTERNATING_SERIES_SNIPPETS } from './alternating-series-snippets';

describe('Alternating Series Polyglot Snippets', () => {
  it('contains all 4 required languages with Kenan AY attribution and identical golden output', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = ALTERNATING_SERIES_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.expectedOutput).toContain('0.6456');
      expect(snippet.expectedOutput).toContain('0.8180');
    }
  });
});

