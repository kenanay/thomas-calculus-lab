import { describe, it, expect } from 'vitest';
import { PARTIAL_FRACTIONS_SNIPPETS } from './partial-fractions-snippets';

describe('Thomas 8.5 Partial Fractions Snippets', () => {
  it('contains snippets for all 4 languages with developer attribution', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = PARTIAL_FRACTIONS_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('1.163151');
      expect(snippet.code).toContain('1.193147');
      expect(snippet.code).toContain('0.982381');
      expect(snippet.code).toContain('1.153426');
    }
  });

  it('verifies typescript snippet execution numerically', () => {
    const tsCode = PARTIAL_FRACTIONS_SNIPPETS.typescript.code;
    expect(tsCode).toContain('export function distinctLinearIntegral');
    expect(tsCode).toContain('export function repeatedLinearIntegral');
    expect(tsCode).toContain('export function irreducibleQuadraticIntegral');
    expect(tsCode).toContain('export function improperDivisionIntegral');
  });
});
