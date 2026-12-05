import { describe, expect, it } from 'vitest';
import {
  SURFACE_AREA_POLYGLOT_SNIPPETS,
  SURFACE_AREA_SNIPPET_GOLDEN_CASE,
} from './surface-area-snippets';

describe('Surface Area Polyglot Snippets', () => {
  it('defines snippets in all 4 required languages targeting Golden Case 19.835809', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of langs) {
      const snippet = SURFACE_AREA_POLYGLOT_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('19.835809');
      expect(snippet.descriptionTr.length).toBeGreaterThan(20);
      expect(snippet.descriptionEn.length).toBeGreaterThan(20);
    }
  });

  it('verifies snippet golden case values', () => {
    expect(SURFACE_AREA_SNIPPET_GOLDEN_CASE.exactArea).toBeCloseTo(19.835809, 5);
    expect(SURFACE_AREA_SNIPPET_GOLDEN_CASE.exactFormulaStr).toContain('8*pi/3');
  });
});
