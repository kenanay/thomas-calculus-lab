import { describe, it, expect } from 'vitest';
import { INTEGRATION_SNIPPETS } from './integration-snippets';

describe('integration-snippets (Thomas 8.1 Polyglot Benchmarks)', () => {
  it('contains valid implementations in all four languages with developer attribution', () => {
    const langs: ('python' | 'typescript' | 'cpp' | 'rust')[] = [
      'python',
      'typescript',
      'cpp',
      'rust'
    ];

    langs.forEach((lang) => {
      const snippet = INTEGRATION_SNIPPETS[lang];
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('8.1');
      expect(snippet.filename).toBeTruthy();
    });
  });

  it('validates common mathematical golden case constants across all languages', () => {
    // All snippets must test standard arctan, completing square, split fractions, and trig conjugate
    Object.values(INTEGRATION_SNIPPETS).forEach((snippet) => {
      expect(snippet.code).toMatch(/0\.321751/);
      expect(snippet.code).toMatch(/0\.791548/);
      expect(snippet.code).toMatch(/1\.000000/);
    });
  });
});
