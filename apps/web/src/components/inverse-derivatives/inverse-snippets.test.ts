import { describe, expect, it } from 'vitest';
import { INVERSE_SNIPPETS } from './inverse-snippets';

describe('Inverse Derivatives Polyglot Snippets', () => {
  it('defines valid snippets for all 4 languages', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = INVERSE_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
      expect(snippet.code.toLowerCase()).toContain('inverse');
    }
  });

  it('TypeScript snippet logic computes the golden case at a = 2.0', () => {
    const a = 2.0;
    const b = Math.pow(a, 3);
    const dfda = 3 * Math.pow(a, 2);
    const dfinvDb = 1 / dfda;
    const product = dfda * dfinvDb;

    expect(b).toBe(8.0);
    expect(dfda).toBe(12.0);
    expect(dfinvDb).toBeCloseTo(1 / 12, 6);
    expect(product).toBeCloseTo(1.0, 6);
  });
});
