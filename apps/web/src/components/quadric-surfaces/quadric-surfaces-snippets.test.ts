import { describe, expect, it } from 'vitest';
import {
  QUADRIC_SURFACES_GOLDEN_OUTPUT,
  QUADRIC_SURFACES_SNIPPETS
} from './quadric-surfaces-snippets';

describe('quadric-surfaces-snippets (VEC-006)', () => {
  it('includes Kenan AY attribution and Section 12.6 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(QUADRIC_SURFACES_SNIPPETS[lang]).toContain('Author: Kenan AY');
      expect(QUADRIC_SURFACES_SNIPPETS[lang]).toContain(
        'Section 12.6 Cylinders and Quadric Surfaces'
      );
    }
  });

  it('exports the verified golden output for Ellipsoid and Saddle at s=1.00', () => {
    expect(QUADRIC_SURFACES_GOLDEN_OUTPUT).toContain(
      'Ellipsoid (s=1.00): k=0.937500, aTrace=1.936492, bTrace=2.904738, area=17.671459'
    );
    expect(QUADRIC_SURFACES_GOLDEN_OUTPUT).toContain(
      'Saddle (s=1.00): z=0.750000, aTrace=1.732051, bTrace=1.732051, area=9.424778, K=-0.250000'
    );
  });
});
