import { describe, expect, it } from 'vitest';
import {
  PARAMETRIC_CALCULUS_EXPECTED_OUTPUT,
  PARAMETRIC_CALCULUS_SNIPPETS
} from './parametric-calculus-snippets';

describe('parametric-calculus polyglot snippets', () => {
  it('includes Kenan AY attribution and Section 11.2 reference across all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(PARAMETRIC_CALCULUS_SNIPPETS[lang]).toContain('Kenan AY');
      expect(PARAMETRIC_CALCULUS_SNIPPETS[lang]).toContain('11.2');
    }
    expect(PARAMETRIC_CALCULUS_EXPECTED_OUTPUT).toContain('dy/dx=1.830488');
    expect(PARAMETRIC_CALCULUS_EXPECTED_OUTPUT).toContain('L=0.489670');
  });
});

