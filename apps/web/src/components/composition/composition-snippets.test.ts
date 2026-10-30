import {describe, expect, it} from 'vitest';
import {COMPOSITION_SNIPPETS} from './composition-snippets';

describe('composition code snippets catalog', () => {
  it('defines valid snippets for all five target languages', () => {
    const expected = ['python', 'c', 'cpp', 'rust', 'typescript'] as const;
    for (const lang of expected) {
      const snippet = COMPOSITION_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code.length).toBeGreaterThan(50);
      expect(snippet.compiler).toBeTruthy();
      expect(snippet.filename).toBeTruthy();
    }
  });

  it('contains composition and transformation logic across snippets', () => {
    expect(COMPOSITION_SNIPPETS.python.code).toContain('compose');
    expect(COMPOSITION_SNIPPETS.c.code).toContain('compose_f_g');
    expect(COMPOSITION_SNIPPETS.cpp.code).toContain('compose');
    expect(COMPOSITION_SNIPPETS.rust.code).toContain('and_then');
    expect(COMPOSITION_SNIPPETS.typescript.code).toContain('compose');
  });
});
