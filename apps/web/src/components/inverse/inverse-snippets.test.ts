import {describe, expect, it} from 'vitest';
import {INVERSE_SNIPPETS} from './inverse-snippets';

describe('Inverse Functions & Logarithms Code Snippets', () => {
  it('tüm 5 dil için kod örneklerini eksiksiz tanımlar', () => {
    const langs = ['python', 'c', 'cpp', 'rust', 'typescript'] as const;
    for (const lang of langs) {
      const snippet = INVERSE_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code.length).toBeGreaterThan(50);
      expect(snippet.compiler).toBeDefined();
    }
  });

  it('her dilde yansıma ve Binary Cross-Entropy fonksiyonu bulunur', () => {
    expect(INVERSE_SNIPPETS.python.code).toContain('def binary_cross_entropy');
    expect(INVERSE_SNIPPETS.c.code).toContain('double binary_cross_entropy');
    expect(INVERSE_SNIPPETS.cpp.code).toContain('binary_cross_entropy');
    expect(INVERSE_SNIPPETS.rust.code).toContain('pub fn binary_cross_entropy');
    expect(INVERSE_SNIPPETS.typescript.code).toContain('computeBCE');
  });
});
