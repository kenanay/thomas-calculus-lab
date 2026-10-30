import {describe, expect, it} from 'vitest';
import {CONTINUITY_SNIPPETS} from './continuity-snippets';

describe('continuity-snippets', () => {
  it('contains snippets for all 5 required languages', () => {
    const languages = CONTINUITY_SNIPPETS.map((s) => s.language);
    expect(languages).toEqual(['typescript', 'python', 'rust', 'cpp', 'c']);
  });

  it('all snippets include continuity check, IVT bisection and smooth sigmoid calculations', () => {
    for (const snippet of CONTINUITY_SNIPPETS) {
      const lower = snippet.code.toLowerCase();
      expect(lower).toContain('continuity');
      expect(lower).toContain('bisection');
      expect(lower).toContain('sigmoid');
      expect(snippet.code.length).toBeGreaterThan(150);
    }
  });
});
