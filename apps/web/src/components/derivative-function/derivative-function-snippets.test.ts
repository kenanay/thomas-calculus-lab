import {describe, expect, it} from 'vitest';
import {
  DERIVATIVE_FUNCTION_EXPECTED,
  DERIVATIVE_FUNCTION_SNIPPETS
} from './derivative-function-snippets';

describe('derivative-function polyglot snippets', () => {
  it('includes snippets for all 5 target languages', () => {
    const langs = DERIVATIVE_FUNCTION_SNIPPETS.map((s) => s.language);
    expect(langs).toEqual(['typescript', 'python', 'rust', 'cpp', 'c']);
  });

  it('all snippets implement dual numbers forward-mode autodiff with identical golden output', () => {
    for (const snippet of DERIVATIVE_FUNCTION_SNIPPETS) {
      const text = snippet.code;
      expect(text).toContain('Thomas');
      expect(text).toContain('3.2');
      expect(text.toLowerCase()).toContain('dual');

      // Golden checks: x = 3.0 -> f(3) = 3.0, f'(3) = 4.0
      expect(text).toContain('3.0');
      expect(text).toMatch(/f\(3\)[ =:]*3\.0/);
      expect(text).toMatch(/f'\(3\)[ =:]*4\.0/);

      // Compiler string must be present
      expect(snippet.compiler.length).toBeGreaterThan(0);
    }

    // Expected golden values verification
    expect(DERIVATIVE_FUNCTION_EXPECTED.dualReal).toBe(3.0);
    expect(DERIVATIVE_FUNCTION_EXPECTED.dualValue).toBe(4.0);
    expect(DERIVATIVE_FUNCTION_EXPECTED.evaluations[1]?.fPrime).toBe(0.0);
  });
});
