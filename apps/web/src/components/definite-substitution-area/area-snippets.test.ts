import { describe, expect, it } from 'vitest';
import {
  AREA_GOLDEN_CASE,
  AREA_POLYGLOT_SNIPPETS,
} from './area-snippets';

describe('area-snippets (Thomas 5.6)', () => {
  it('defines valid snippets for all 4 required languages', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    langs.forEach((lang) => {
      const snip = AREA_POLYGLOT_SNIPPETS[lang];
      expect(snip).toBeDefined();
      expect(snip.language).toBe(lang);
      expect(snip.filename).toBeTruthy();
      expect(snip.descriptionTr).toBeTruthy();
      expect(snip.descriptionEn).toBeTruthy();
      expect(snip.code).toContain('Thomas');
      expect(snip.code).toContain('Kenan AY');
    });
  });

  it('matches the golden case parameters and analytical area 4.5', () => {
    expect(AREA_GOLDEN_CASE.a).toBe(-1.0);
    expect(AREA_GOLDEN_CASE.b).toBe(2.0);
    expect(AREA_GOLDEN_CASE.exactArea).toBe(4.5);
    expect(AREA_GOLDEN_CASE.intersectionRoots).toEqual([-1.0, 2.0]);
  });
});
