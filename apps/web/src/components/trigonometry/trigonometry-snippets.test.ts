import {describe, expect, it} from 'vitest';
import {TRIG_SNIPPETS} from './trigonometry-snippets';

describe('TRIG_SNIPPETS', () => {
  it('defines valid snippets for all 5 required languages', () => {
    const expectedLanguages = ['python', 'c', 'cpp', 'rust', 'typescript'] as const;
    expect(Object.keys(TRIG_SNIPPETS)).toEqual(expectedLanguages);

    for (const lang of expectedLanguages) {
      const snippet = TRIG_SNIPPETS[lang];
      expect(snippet.id).toBe(lang);
      expect(snippet.name.length).toBeGreaterThan(0);
      expect(snippet.compiler.length).toBeGreaterThan(0);
      expect(snippet.filename.length).toBeGreaterThan(0);
      expect(snippet.code.length).toBeGreaterThan(50);
      expect(snippet.code).toContain('cos');
      expect(snippet.code).toContain('sin');
    }
  });

  it('contains transformer positional encoding logic in python, cpp, rust, typescript', () => {
    expect(TRIG_SNIPPETS.python.code).toContain('transformer_positional_encoding');
    expect(TRIG_SNIPPETS.cpp.code).toContain('transformer_pe');
    expect(TRIG_SNIPPETS.rust.code).toContain('transformer_pe');
    expect(TRIG_SNIPPETS.typescript.code).toContain('transformerPE');
  });
});
