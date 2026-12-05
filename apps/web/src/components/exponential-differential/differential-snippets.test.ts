import { describe, expect, it } from 'vitest';
import {
  DIFFERENTIAL_POLYGLOT_SNIPPETS,
  DIFFERENTIAL_SNIPPET_GOLDEN_CASE,
} from './differential-snippets';

describe('Thomas 7.2 Polyglot Code Snippets', () => {
  it('contains valid code snippets for Python, TypeScript, C++, and Rust', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = DIFFERENTIAL_POLYGLOT_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.filename.length).toBeGreaterThan(0);
      expect(snippet.code.length).toBeGreaterThan(100);
      expect(snippet.descriptionTr.length).toBeGreaterThan(20);
      expect(snippet.descriptionEn.length).toBeGreaterThan(20);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('5730');
    }
  });

  it('defines golden case matching Thomas 7.2 analytical results', () => {
    expect(DIFFERENTIAL_SNIPPET_GOLDEN_CASE.modelName).toBe('diff-carbon-dating');
    expect(DIFFERENTIAL_SNIPPET_GOLDEN_CASE.halfLife).toBe(5730);
    expect(DIFFERENTIAL_SNIPPET_GOLDEN_CASE.yAt1HalfLife).toBe(50.0);
    expect(DIFFERENTIAL_SNIPPET_GOLDEN_CASE.yAt3HalfLives).toBe(12.5);
    expect(DIFFERENTIAL_SNIPPET_GOLDEN_CASE.coolingTempAt20).toBeCloseTo(45.751556, 5);
  });
});
