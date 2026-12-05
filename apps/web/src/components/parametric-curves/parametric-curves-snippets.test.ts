import { describe, expect, it } from 'vitest';
import {
  PARAMETRIC_CURVES_EXPECTED_OUTPUT,
  PARAMETRIC_CURVES_SNIPPETS
} from './parametric-curves-snippets';

describe('parametric-curves polyglot snippets', () => {
  it('includes Kenan AY attribution and Section 11.1 reference across all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(PARAMETRIC_CURVES_SNIPPETS[lang]).toContain('Kenan AY');
      expect(PARAMETRIC_CURVES_SNIPPETS[lang]).toContain('11.1');
    }
    expect(PARAMETRIC_CURVES_EXPECTED_OUTPUT).toContain('pos=(1.080605, 1.682942)');
    expect(PARAMETRIC_CURVES_EXPECTED_OUTPUT).toContain('pos=(-1.000000, 2.000000)');
    expect(PARAMETRIC_CURVES_EXPECTED_OUTPUT).toContain('pos=(0.158529, 0.459698)');
  });
});

