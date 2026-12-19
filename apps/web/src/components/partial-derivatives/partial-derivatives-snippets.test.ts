import { describe, expect, it } from 'vitest';
import {
  PARTIAL_DERIVATIVES_GOLDEN_OUTPUT,
  PARTIAL_DERIVATIVES_SNIPPETS
} from './partial-derivatives-snippets';

describe('partial-derivatives-snippets (PDR-003)', () => {
  it('includes Kenan AY attribution and Section 14.3 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(PARTIAL_DERIVATIVES_SNIPPETS[lang]).toContain('Author: Kenan AY');
      expect(PARTIAL_DERIVATIVES_SNIPPETS[lang]).toContain(
        'Section 14.3 Partial Derivatives'
      );
    }
  });

  it('exports verified golden output for ThomasEx1 and Harmonic Laplace surfaces', () => {
    expect(PARTIAL_DERIVATIVES_GOLDEN_OUTPUT).toContain(
      'ThomasEx1 (1.00, 2.00): z=8.000000, fx=8.000000, fy=4.000000, fxy=3.000000, laplacian=2.000000'
    );
    expect(PARTIAL_DERIVATIVES_GOLDEN_OUTPUT).toContain(
      'Harmonic (0.50, 1.00): z=0.890808, fx=0.890808, fy=-1.387351, fxy=-1.387351, laplacian=0.000000'
    );
  });
});
