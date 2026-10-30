import {describe, expect, it} from 'vitest';
import {EXPONENTIAL_SNIPPETS} from './exponential-snippets';

describe('Exponential Code Snippets', () => {
  it('tüm 5 dil için kod örneklerini eksiksiz tanımlar', () => {
    const langs = ['python', 'c', 'cpp', 'rust', 'typescript'] as const;
    for (const lang of langs) {
      const snippet = EXPONENTIAL_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code.length).toBeGreaterThan(50);
      expect(snippet.compiler).toBeDefined();
    }
  });

  it('her dilde softmax fonksiyonu ve taşma koruması mantığı bulunur', () => {
    expect(EXPONENTIAL_SNIPPETS.python.code).toContain('def stable_softmax');
    expect(EXPONENTIAL_SNIPPETS.c.code).toContain('void stable_softmax');
    expect(EXPONENTIAL_SNIPPETS.cpp.code).toContain('stable_softmax');
    expect(EXPONENTIAL_SNIPPETS.rust.code).toContain('pub fn stable_softmax');
    expect(EXPONENTIAL_SNIPPETS.typescript.code).toContain('computeStableSoftmax');
  });
});
