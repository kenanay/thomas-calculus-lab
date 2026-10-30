import {describe, expect, it} from 'vitest';
import {PRECISE_LIMIT_SNIPPETS} from './precise-limit-snippets';

describe('Precise Limit Polyglot Snippets', () => {
  it('5 temel dili (TypeScript, Python, Rust, C++, C) eksiksiz içerir', () => {
    const langs = PRECISE_LIMIT_SNIPPETS.map((s) => s.language);
    expect(langs).toEqual(['typescript', 'python', 'rust', 'cpp', 'c']);
  });

  it('tüm snippetler delta ve epsilon hesabı içerir', () => {
    for (const snippet of PRECISE_LIMIT_SNIPPETS) {
      expect(snippet.code).toMatch(/delta/i);
      expect(snippet.code).toMatch(/epsilon/i);
      expect(snippet.compiler.length).toBeGreaterThan(5);
    }
  });
});
