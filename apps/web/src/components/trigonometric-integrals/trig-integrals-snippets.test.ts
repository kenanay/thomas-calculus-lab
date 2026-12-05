import { describe, expect, it } from 'vitest';
import { TRIG_INTEGRAL_SNIPPETS } from './trig-integrals-snippets';

describe('Trigonometric Integrals Polyglot Snippets', () => {
  it('contains valid code snippets for Python, TypeScript, C++, and Rust', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = TRIG_INTEGRAL_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.code.length).toBeGreaterThan(100);
      expect(snippet.filename.length).toBeGreaterThan(0);
      expect(snippet.descriptionTr.length).toBeGreaterThan(0);
      expect(snippet.descriptionEn.length).toBeGreaterThan(0);
      expect(snippet.code).toContain('Kenan AY');
    }
  });

  it('verifies that each snippet references all 4 canonical golden cases', () => {
    for (const snippet of Object.values(TRIG_INTEGRAL_SNIPPETS)) {
      expect(snippet.code).toContain('0.133333');
      expect(snippet.code).toContain('0.666667');
      expect(snippet.code).toContain('0.196350');
      expect(snippet.code).toContain('0.600000');
    }
  });
});
