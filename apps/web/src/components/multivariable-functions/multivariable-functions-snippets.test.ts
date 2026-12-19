import { describe, expect, it } from 'vitest';
import {
  MULTIVARIABLE_FUNCTIONS_GOLDEN_OUTPUT,
  MULTIVARIABLE_FUNCTIONS_SNIPPETS
} from './multivariable-functions-snippets';

describe('multivariable-functions-snippets (PDR-001)', () => {
  it('includes Kenan AY attribution and Section 14.1 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(MULTIVARIABLE_FUNCTIONS_SNIPPETS[lang]).toContain(
        'Author: Kenan AY'
      );
      expect(MULTIVARIABLE_FUNCTIONS_SNIPPETS[lang]).toContain(
        'Section 14.1 Functions of Several Variables'
      );
    }
  });

  it('exports verified golden output for Paraboloid (3,4) and LogExterior (3,0)', () => {
    expect(MULTIVARIABLE_FUNCTIONS_GOLDEN_OUTPUT).toContain(
      'Paraboloid (3.00, 4.00): z=75.000000, r=5.000000, level_r=5.000000, in_domain=true'
    );
    expect(MULTIVARIABLE_FUNCTIONS_GOLDEN_OUTPUT).toContain(
      'LogExterior (3.00, 0.00): z=1.609438, r=3.000000, margin=1.000000, in_domain=true'
    );
  });
});
