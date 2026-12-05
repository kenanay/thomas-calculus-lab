import { describe, expect, it } from 'vitest';
import {
  VOLUME_GOLDEN_CASE,
  VOLUME_POLYGLOT_SNIPPETS,
} from './volume-snippets';

describe('volume-snippets polyglot code twins (Thomas 6.1)', () => {
  it('defines valid golden case values for disk method', () => {
    expect(VOLUME_GOLDEN_CASE.a).toBe(0.0);
    expect(VOLUME_GOLDEN_CASE.b).toBe(4.0);
    expect(VOLUME_GOLDEN_CASE.exactVolume).toBeCloseTo(8 * Math.PI, 6);
  });

  it('contains valid code snippets for all 4 target languages', () => {
    const languages: Array<'python' | 'typescript' | 'cpp' | 'rust'> = [
      'python',
      'typescript',
      'cpp',
      'rust',
    ];

    for (const lang of languages) {
      const snippet = VOLUME_POLYGLOT_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code.length).toBeGreaterThan(100);
      expect(snippet.filename).toBeTruthy();
      expect(snippet.descriptionTr).toBeTruthy();
      expect(snippet.descriptionEn).toBeTruthy();
      // Verifies mention of Kenan AY
      expect(snippet.code).toContain('Kenan AY');
      // Verifies mention of Section 6.1
      expect(snippet.code).toContain('6.1');
    }
  });
});
