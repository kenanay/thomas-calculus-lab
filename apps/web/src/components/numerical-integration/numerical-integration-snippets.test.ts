import { describe, it, expect } from 'vitest';
import { NUMERICAL_INTEGRATION_SNIPPETS } from './numerical-integration-snippets';

describe('Thomas 8.7 Polyglot Snippets', () => {
  it('contains Python, TypeScript, C++, and Rust implementations', () => {
    const keys = Object.keys(NUMERICAL_INTEGRATION_SNIPPETS);
    expect(keys).toContain('python');
    expect(keys).toContain('typescript');
    expect(keys).toContain('cpp');
    expect(keys).toContain('rust');
  });

  it('includes Kenan AY developer attribution in all snippets', () => {
    for (const snippet of Object.values(NUMERICAL_INTEGRATION_SNIPPETS)) {
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.code).toContain('trapezoidal');
      expect(snippet.code).toContain('simpson');
      expect(snippet.filename.length).toBeGreaterThan(0);
      expect(snippet.explanationTr.length).toBeGreaterThan(0);
      expect(snippet.explanationEn.length).toBeGreaterThan(0);
    }
  });
});
