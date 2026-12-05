import { describe, expect, it } from 'vitest';
import {
  SPACE_ARC_LENGTH_GOLDEN_OUTPUT,
  SPACE_ARC_LENGTH_SNIPPETS
} from './space-arc-length-snippets';

describe('space-arc-length-snippets (VVF-003)', () => {
  it('includes Kenan AY attribution and Section 13.3 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(SPACE_ARC_LENGTH_SNIPPETS[lang]).toContain('Author: Kenan AY');
      expect(SPACE_ARC_LENGTH_SNIPPETS[lang]).toContain(
        'Section 13.3 Arc Length in Space'
      );
    }
  });

  it('exports the verified golden output for Helix345 and ConicalSpiral at t=1.00, n=8', () => {
    expect(SPACE_ARC_LENGTH_GOLDEN_OUTPUT).toContain(
      'Helix345 (t=1.00, n=8): L_exact=5.000000, L_poly=4.998829, err=0.001171'
    );
    expect(SPACE_ARC_LENGTH_GOLDEN_OUTPUT).toContain(
      'ConicalSpiral (t=1.00, n=8): L_exact=2.976151, L_poly=2.974861, err=0.001290'
    );
  });
});
