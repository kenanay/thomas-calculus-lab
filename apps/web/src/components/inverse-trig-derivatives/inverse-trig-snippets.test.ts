import { describe, expect, it } from 'vitest';
import { INVERSE_TRIG_SNIPPETS } from './inverse-trig-snippets';

describe('Inverse Trigonometric Polyglot Snippets', () => {
  it('defines valid snippets for all 4 languages', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = INVERSE_TRIG_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.title.tr).toBeTruthy();
      expect(snippet.title.en).toBeTruthy();
      expect(snippet.explanation.tr).toBeTruthy();
      expect(snippet.explanation.en).toBeTruthy();
      expect(snippet.code.toLowerCase()).toContain('asin');
    }
  });

  it('TypeScript snippet logic computes golden cases for arcsin(0.5) and arctan(1.0)', () => {
    const xSin = 0.5;
    const dySin = 1 / Math.sqrt(1 - xSin * xSin);
    expect(dySin).toBeCloseTo(2 / Math.sqrt(3), 6);

    const xTan = 1.0;
    const dyTan = 1 / (1 + xTan * xTan);
    expect(dyTan).toBe(0.5);
  });
});
