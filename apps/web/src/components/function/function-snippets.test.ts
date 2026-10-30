import {describe, expect, it} from 'vitest';
import {FUNCTION_SNIPPETS} from './function-snippets';

describe('function code snippets catalog', () => {
  it('defines valid snippets for all five target languages', () => {
    const expected = ['python', 'c', 'cpp', 'rust', 'typescript'] as const;
    for (const lang of expected) {
      const snippet = FUNCTION_SNIPPETS[lang];
      expect(snippet).toBeDefined();
      expect(snippet.code.length).toBeGreaterThan(50);
      expect(snippet.compiler).toBeTruthy();
      expect(snippet.filename).toBeTruthy();
    }
  });

  it('includes natural domain checks across implementations', () => {
    expect(FUNCTION_SNIPPETS.python.code).toContain('math.sqrt');
    expect(FUNCTION_SNIPPETS.c.code).toContain('sqrt');
    expect(FUNCTION_SNIPPETS.cpp.code).toContain('std::optional');
    expect(FUNCTION_SNIPPETS.rust.code).toContain('Option<f64>');
    expect(FUNCTION_SNIPPETS.typescript.code).toContain('DOMAIN_ERROR');
  });
});
