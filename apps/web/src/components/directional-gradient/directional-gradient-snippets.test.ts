import { describe, expect, it } from 'vitest';
import {
  DIRECTIONAL_GRADIENT_GOLDEN_OUTPUT,
  DIRECTIONAL_GRADIENT_SNIPPETS
} from './directional-gradient-snippets';

describe('directional-gradient-snippets (PDR-005)', () => {
  it('includes Kenan AY attribution and Section 14.5 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(DIRECTIONAL_GRADIENT_SNIPPETS[lang]).toContain('Author: Kenan AY');
      expect(DIRECTIONAL_GRADIENT_SNIPPETS[lang]).toContain(
        'Section 14.5 Directional Derivatives and Gradient Vectors'
      );
    }
  });

  it('exports verified golden output for EllipticBowl and GaussianPeak', () => {
    expect(DIRECTIONAL_GRADIENT_GOLDEN_OUTPUT).toContain(
      'EllipticBowl (3.00, 2.00, a=0): |grad|=5.000000, D_u=3.000000, descent=-5.000000'
    );
    expect(DIRECTIONAL_GRADIENT_GOLDEN_OUTPUT).toContain(
      'GaussianPeak (2.00, 0.00, a=180): |grad|=1.471518, D_u=1.471518, descent=-1.471518'
    );
  });
});
