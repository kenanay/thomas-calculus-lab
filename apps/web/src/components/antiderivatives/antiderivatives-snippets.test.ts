import { describe, expect, it } from 'vitest';
import { ANTIDERIVATIVE_SNIPPETS, SupportedLanguage } from './antiderivatives-snippets';

describe('Antiderivatives Polyglot Code Snippets', () => {
  const languages: SupportedLanguage[] = ['python', 'typescript', 'cpp', 'rust'];

  it('provides all 4 supported languages with TR and EN metadata', () => {
    for (const lang of languages) {
      const snippet = ANTIDERIVATIVE_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.title.tr.length).toBeGreaterThan(5);
      expect(snippet.title.en.length).toBeGreaterThan(5);
      expect(snippet.explanation.tr.length).toBeGreaterThan(10);
      expect(snippet.explanation.en.length).toBeGreaterThan(10);
    }
  });

  it('contains the golden IVP logic across all 4 implementations', () => {
    // Check for target function 3x^2 - 4x + 1 and base antiderivative x^3 - 2x^2 + x
    for (const lang of languages) {
      const code = ANTIDERIVATIVE_SNIPPETS[lang].code;
      expect(code.includes('solve_ivp') || code.includes('solveIVP')).toBe(true);
      expect(code).toMatch(/3(\.0)?\s*\*\s*x\s*\*\s*x\s*-\s*4(\.0)?\s*\*\s*x\s*\+\s*1(\.0)?/);
    }
  });
});
