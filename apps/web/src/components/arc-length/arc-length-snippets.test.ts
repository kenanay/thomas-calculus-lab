import { describe, expect, it } from 'vitest';
import {
  ARC_LENGTH_POLYGLOT_SNIPPETS,
  ARC_LENGTH_SNIPPET_GOLDEN_CASE,
} from './arc-length-snippets';

describe('Arc Length Polyglot Snippets', () => {
  it('defines snippets in all 4 required languages targeting Golden Case 13/6', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of langs) {
      const snippet = ARC_LENGTH_POLYGLOT_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('13');
      expect(snippet.descriptionTr.length).toBeGreaterThan(20);
      expect(snippet.descriptionEn.length).toBeGreaterThan(20);
    }
  });

  it('verifies snippet golden case values', () => {
    expect(ARC_LENGTH_SNIPPET_GOLDEN_CASE.exactLength).toBeCloseTo(13 / 6, 6);
    expect(ARC_LENGTH_SNIPPET_GOLDEN_CASE.exactFormulaStr).toBe('13/6');
  });
});
