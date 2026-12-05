import { describe, expect, it } from 'vitest';
import {
  WORK_FLUID_POLYGLOT_SNIPPETS,
  WORK_FLUID_SNIPPET_GOLDEN_CASE,
} from './work-fluid-snippets';

describe('Work and Fluid Forces Polyglot Snippets', () => {
  it('defines snippets in all 4 required languages targeting Golden Case 1.56 J', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of langs) {
      const snippet = WORK_FLUID_POLYGLOT_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('1.56');
      expect(snippet.descriptionTr.length).toBeGreaterThan(20);
      expect(snippet.descriptionEn.length).toBeGreaterThan(20);
    }
  });

  it('verifies snippet golden case values', () => {
    expect(WORK_FLUID_SNIPPET_GOLDEN_CASE.exactWorkJoules).toBe(1.56);
    expect(WORK_FLUID_SNIPPET_GOLDEN_CASE.exactFormulaStr).toContain('1.56 J');
  });
});
