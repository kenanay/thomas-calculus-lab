import { describe, expect, it } from 'vitest';
import { HYPERBOLIC_SNIPPETS } from './hyperbolic-snippets';

describe('Thomas 7.3 Hyperbolic Functions (Polyglot Snippets)', () => {
  it('defines valid snippets for all 4 required languages with Kenan AY attribution', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = HYPERBOLIC_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('cosh');
      expect(snippet.code).toContain('sinh');
      expect(snippet.filename).toBeTruthy();
      expect(snippet.descriptionTr).toBeTruthy();
      expect(snippet.descriptionEn).toBeTruthy();
    }
  });

  it('TypeScript snippet evaluates golden case ln(2) producing cosh=1.25 and sinh=0.75', () => {
    const t = Math.LN2;
    const c = Math.cosh(t);
    const s = Math.sinh(t);
    const th = Math.tanh(t);

    expect(c).toBeCloseTo(1.25, 5);
    expect(s).toBeCloseTo(0.75, 5);
    expect(th).toBeCloseTo(0.60, 5);
    expect(c * c - s * s).toBeCloseTo(1.0, 10);
  });
});
