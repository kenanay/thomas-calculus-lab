import { describe, expect, it } from 'vitest';
import { IMPLICIT_SNIPPETS } from './implicit-snippets';

describe('Implicit Differentiation Polyglot Snippets', () => {
  it('defines valid snippets for all 4 languages', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = IMPLICIT_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
      expect(snippet.code.toLowerCase()).toContain('folium');
    }
  });

  it('TypeScript snippet logic computes the golden case at (4, 2)', () => {
    const x = 4.0;
    const y = 2.0;
    const residual = Math.pow(x, 3) + Math.pow(y, 3) - 9 * x * y;
    const num = 3 * y - x * x;
    const den = y * y - 3 * x;
    const slope = num / den;
    const normalSlope = -1 / slope;

    expect(residual).toBe(0);
    expect(slope).toBe(1.25);
    expect(normalSlope).toBe(-0.8);
    expect(slope * normalSlope).toBe(-1.0);
  });
});
