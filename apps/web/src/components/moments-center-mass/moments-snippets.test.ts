import { describe, expect, it } from 'vitest';
import {
  MOMENTS_POLYGLOT_SNIPPETS,
  MOMENTS_SNIPPET_GOLDEN_CASE,
} from './moments-snippets';

describe('Moments and Centers of Mass Polyglot Snippets (Thomas 6.6)', () => {
  it('verifies all 4 language snippets exist and contain golden case values', () => {
    const languages = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of languages) {
      const snippet = MOMENTS_POLYGLOT_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.language).toBe(lang);
      expect(snippet.filename).toBeTruthy();
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('1.6');
      expect(snippet.descriptionTr).toBeTruthy();
      expect(snippet.descriptionEn).toBeTruthy();
    }
  });

  it('verifies golden case constants', () => {
    expect(MOMENTS_SNIPPET_GOLDEN_CASE.exactArea).toBeCloseTo(32 / 3, 6);
    expect(MOMENTS_SNIPPET_GOLDEN_CASE.exactXBar).toBe(0.0);
    expect(MOMENTS_SNIPPET_GOLDEN_CASE.exactYBar).toBe(1.6);
    expect(MOMENTS_SNIPPET_GOLDEN_CASE.exactPappusVolume).toBeCloseTo((512 * Math.PI) / 15, 5);
  });
});
