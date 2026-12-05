import { describe, expect, it } from 'vitest';
import { FINITE_SUMS_SNIPPETS } from './finite-sums-snippets';

describe('Finite Sums Polyglot Snippets', () => {
  const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

  it('provides all 4 required language implementations', () => {
    languages.forEach((lang) => {
      const snippet = FINITE_SUMS_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
      expect(snippet.code.length).toBeGreaterThan(50);
    });
  });

  it('contains expected math constants and formulas in every snippet', () => {
    languages.forEach((lang) => {
      const code = FINITE_SUMS_SNIPPETS[lang].code;
      expect(code.includes('0.78125')).toBe(true);
      expect(code.includes('0.53125')).toBe(true);
      expect(code.includes('0.6718')).toBe(true);
      expect(code.includes('0.65625')).toBe(true);
    });
  });
});
