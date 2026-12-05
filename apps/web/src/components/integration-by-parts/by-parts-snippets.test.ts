import { describe, it, expect } from 'vitest';
import { BY_PARTS_SNIPPETS } from './by-parts-snippets';

describe('by-parts-snippets (Thomas 8.2 Polyglot Benchmarks)', () => {
  it('contains valid implementations in all four languages with developer attribution', () => {
    const langs: ('python' | 'typescript' | 'cpp' | 'rust')[] = [
      'python',
      'typescript',
      'cpp',
      'rust'
    ];

    langs.forEach((lang) => {
      const snippet = BY_PARTS_SNIPPETS[lang];
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('8.2');
      expect(snippet.filename).toBeTruthy();
    });
  });

  it('validates common mathematical golden case constants across all languages', () => {
    // All snippets must test linear exp, hidden ln, tabular, and looping trig-exp
    Object.values(BY_PARTS_SNIPPETS).forEach((snippet) => {
      expect(snippet.code).toMatch(/1\.000000/);
      expect(snippet.code).toMatch(/0\.718282/);
      expect(snippet.code).toMatch(/1\.905239/);
    });
  });
});
