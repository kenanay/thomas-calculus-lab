import { describe, expect, it } from 'vitest';
import {
  LOGARITHM_POLYGLOT_SNIPPETS,
  LOGARITHM_SNIPPET_GOLDEN_CASE,
} from './logarithm-snippets';

describe('Thomas 7.1 Polyglot Code Snippets', () => {
  it('contains valid code snippets for Python, TypeScript, C++, and Rust', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = LOGARITHM_POLYGLOT_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.filename.length).toBeGreaterThan(0);
      expect(snippet.code.length).toBeGreaterThan(100);
      expect(snippet.descriptionTr.length).toBeGreaterThan(20);
      expect(snippet.descriptionEn.length).toBeGreaterThan(20);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('ln(2)');
      expect(snippet.code).toContain('64');
    }
  });

  it('defines golden case matching Thomas 7.1 analytical results', () => {
    expect(LOGARITHM_SNIPPET_GOLDEN_CASE.modelName).toBe('log-integral-ln2');
    expect(LOGARITHM_SNIPPET_GOLDEN_CASE.exactLn2).toBeCloseTo(0.69314718, 6);
    expect(LOGARITHM_SNIPPET_GOLDEN_CASE.derivativeAt2).toBe(0.5);
    expect(LOGARITHM_SNIPPET_GOLDEN_CASE.eulerE).toBeCloseTo(2.718281828, 8);
  });
});
