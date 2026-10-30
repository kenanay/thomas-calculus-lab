import {describe, expect, it} from 'vitest';

import {CODE_SNIPPETS, type SupportedLanguage} from './code-snippets';

describe('polyglot code snippets', () => {
  const languages: SupportedLanguage[] = ['python', 'c', 'cpp', 'rust', 'typescript'];

  it('5 temel dili eksiksiz içerir', () => {
    expect(Object.keys(CODE_SNIPPETS).sort()).toEqual(languages.sort());
  });

  it.each(languages)('%s dili aynı golden çıktıyı ve doğrulanmış derleyici bilgisini taşır', (lang) => {
    const snippet = CODE_SNIPPETS[lang];
    expect(snippet.compiler).toBeTruthy();
    expect(snippet.code).toContain('multiply');
    expect(snippet.expectedOutput).toContain('4');
    expect(snippet.expectedOutput).toContain('8');
    expect(snippet.descriptionTr.length).toBeGreaterThan(10);
    expect(snippet.descriptionEn.length).toBeGreaterThan(10);
  });
});
