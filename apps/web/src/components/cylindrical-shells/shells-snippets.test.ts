import { describe, expect, it } from 'vitest';
import {
  SHELLS_GOLDEN_CASE,
  SHELLS_POLYGLOT_SNIPPETS,
} from './shells-snippets';

describe('Cylindrical Shells Polyglot Snippets', () => {
  it('contains snippets for all 4 languages with Kenan AY developer attribution', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;

    for (const lang of langs) {
      const snippet = SHELLS_POLYGLOT_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.filename).toBeTruthy();
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('16');
      expect(snippet.descriptionTr).toBeTruthy();
      expect(snippet.descriptionEn).toBeTruthy();
    }
  });

  it('verifies exact mathematical golden case value 16*pi/5', () => {
    const expected = (16 * Math.PI) / 5; // ~10.05309649
    expect(SHELLS_GOLDEN_CASE.exactVolume).toBeCloseTo(expected, 6);
  });
});
