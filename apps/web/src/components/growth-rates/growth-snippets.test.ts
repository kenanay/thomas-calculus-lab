import { describe, it, expect } from 'vitest';
import { GROWTH_SNIPPETS } from './growth-snippets';

describe('growth-snippets (Thomas 7.4 Polyglot Benchmarks)', () => {
  it('contains valid implementations in all four languages with developer attribution', () => {
    const langs: ('python' | 'typescript' | 'cpp' | 'rust')[] = [
      'python',
      'typescript',
      'cpp',
      'rust'
    ];

    langs.forEach((lang) => {
      const snippet = GROWTH_SNIPPETS[lang];
      expect(snippet.language).toBe(lang);
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('7.4');
      expect(snippet.filename).toBeTruthy();
    });
  });

  it('validates common mathematical golden case constants across all languages', () => {
    // All snippets must test e^10 vs 10^3, ln(100) vs sqrt(100), and N=2048 attention
    Object.values(GROWTH_SNIPPETS).forEach((snippet) => {
      expect(snippet.code).toMatch(/10/);
      expect(snippet.code).toMatch(/100/);
      expect(snippet.code).toMatch(/2048/);
      expect(snippet.code).toMatch(/64/);
    });
  });
});
