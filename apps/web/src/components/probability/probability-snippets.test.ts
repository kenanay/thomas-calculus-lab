import { describe, it, expect } from 'vitest';
import { PROBABILITY_SNIPPETS } from './probability-snippets';

describe('Thomas 8.9 Polyglot Snippets', () => {
  it('contains Python, TypeScript, C++, and Rust implementations', () => {
    const keys = Object.keys(PROBABILITY_SNIPPETS);
    expect(keys).toContain('python');
    expect(keys).toContain('typescript');
    expect(keys).toContain('cpp');
    expect(keys).toContain('rust');
  });

  it('includes Kenan AY developer attribution in all snippets', () => {
    for (const snippet of Object.values(PROBABILITY_SNIPPETS)) {
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code.toLowerCase()).toContain('exponential');
      expect(snippet.code.toLowerCase()).toContain('uniform');
      expect(snippet.filename.length).toBeGreaterThan(0);
      expect(snippet.explanationTr.length).toBeGreaterThan(0);
      expect(snippet.explanationEn.length).toBeGreaterThan(0);
    }
  });
});
