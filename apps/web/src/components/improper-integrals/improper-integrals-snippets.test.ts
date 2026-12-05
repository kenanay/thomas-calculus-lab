import { describe, it, expect } from 'vitest';
import { IMPROPER_INTEGRALS_SNIPPETS } from './improper-integrals-snippets';

describe('Thomas 8.8 Polyglot Snippets', () => {
  it('contains Python, TypeScript, C++, and Rust implementations', () => {
    const keys = Object.keys(IMPROPER_INTEGRALS_SNIPPETS);
    expect(keys).toContain('python');
    expect(keys).toContain('typescript');
    expect(keys).toContain('cpp');
    expect(keys).toContain('rust');
  });

  it('includes Kenan AY developer attribution in all snippets', () => {
    for (const snippet of Object.values(IMPROPER_INTEGRALS_SNIPPETS)) {
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code.toLowerCase()).toContain('type1');
      expect(snippet.code.toLowerCase()).toContain('type2');
      expect(snippet.filename.length).toBeGreaterThan(0);
      expect(snippet.explanationTr.length).toBeGreaterThan(0);
      expect(snippet.explanationEn.length).toBeGreaterThan(0);
    }
  });
});
