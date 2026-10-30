import {describe, expect, it} from 'vitest';
import {GRAPHING_SNIPPETS} from './graphing-snippets';

describe('GRAPHING_SNIPPETS', () => {
  it('defines valid snippets for all 5 required languages', () => {
    const expectedLanguages = ['python', 'c', 'cpp', 'rust', 'typescript'] as const;
    expect(Object.keys(GRAPHING_SNIPPETS)).toEqual(expectedLanguages);

    for (const lang of expectedLanguages) {
      const snippet = GRAPHING_SNIPPETS[lang];
      expect(snippet.id).toBe(lang);
      expect(snippet.name.length).toBeGreaterThan(0);
      expect(snippet.compiler.length).toBeGreaterThan(0);
      expect(snippet.filename.length).toBeGreaterThan(0);
      expect(snippet.code.length).toBeGreaterThan(50);
      expect(snippet.code).toContain('aliased');
    }
  });

  it('contains nyquist-shannon aliasing logic in snippets', () => {
    expect(GRAPHING_SNIPPETS.python.code).toContain('Nyquist');
    expect(GRAPHING_SNIPPETS.typescript.code).toContain('Nyquist-Shannon');
  });
});
