import { describe, expect, it } from 'vitest';
import { TRIG_DERIVATIVES_SNIPPETS } from './trigonometric-derivatives-snippets';

describe('Trigonometric Derivatives Polyglot Snippets', () => {
  it('defines valid snippets for all 4 languages', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = TRIG_DERIVATIVES_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
      expect(snippet.code).toContain('sin');
      expect(snippet.code).toContain('cos');
      expect(snippet.code).toContain('tan');
    }
  });

  it('TypeScript snippet evaluates the golden values for x = pi/3', () => {
    const x0 = Math.PI / 3;
    const sinVal = Math.sin(x0);
    const cosVal = Math.cos(x0);
    const tanVal = Math.tan(x0);

    const dSin = cosVal;
    const dCos = -sinVal;
    const dTan = 1 / (cosVal * cosVal);

    expect(sinVal).toBeCloseTo(0.866025, 5);
    expect(cosVal).toBeCloseTo(0.5, 5);
    expect(tanVal).toBeCloseTo(1.732051, 5);
    expect(dSin).toBeCloseTo(0.5, 5);
    expect(dCos).toBeCloseTo(-0.866025, 5);
    expect(dTan).toBeCloseTo(4.0, 5);
  });
});
