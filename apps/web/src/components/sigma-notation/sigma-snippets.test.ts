import { describe, expect, it } from 'vitest';
import { SIGMA_SNIPPETS } from './sigma-snippets';

describe('Sigma Notation Polyglot Snippets', () => {
  it('contains snippets for all 4 languages with non-empty code and metadata', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = SIGMA_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code.length).toBeGreaterThan(50);
      expect(snippet.title.tr.length).toBeGreaterThan(5);
      expect(snippet.title.en.length).toBeGreaterThan(5);
      expect(snippet.explanation.tr.length).toBeGreaterThan(10);
      expect(snippet.explanation.en.length).toBeGreaterThan(10);
    }
  });

  it('verifies the mathematical golden values in the snippet texts', () => {
    for (const snippet of Object.values(SIGMA_SNIPPETS)) {
      expect(snippet.code).toContain('385');
      expect(snippet.code).toContain('0.38500');
    }
  });
});
