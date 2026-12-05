import { describe, expect, it } from 'vitest';
import {
  SPACE_CURVES_GOLDEN_OUTPUT,
  SPACE_CURVES_SNIPPETS
} from './space-curves-snippets';

describe('space-curves-snippets (VVF-001)', () => {
  it('includes Kenan AY attribution and Section 13.1 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(SPACE_CURVES_SNIPPETS[lang]).toContain('Author: Kenan AY');
      expect(SPACE_CURVES_SNIPPETS[lang]).toContain(
        'Section 13.1 Curves in Space and Their Tangents'
      );
    }
  });

  it('exports the verified golden output for Helix and TwistedCubic at t=1.00', () => {
    expect(SPACE_CURVES_GOLDEN_OUTPUT).toContain(
      'Helix (t=1.00): r=(1.080605, 1.682942, 1.500000), speed=2.500000, T=(-0.673177, 0.432242, 0.600000), |a|=2.000000'
    );
    expect(SPACE_CURVES_GOLDEN_OUTPUT).toContain(
      'TwistedCubic (t=1.00): r=(1.000000, 1.000000, 0.666667), speed=3.000000, T=(0.333333, 0.666667, 0.666667), |a|=4.472136'
    );
  });
});
