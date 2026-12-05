import { describe, expect, it } from 'vitest';
import {
  LINES_PLANES_GOLDEN_OUTPUT,
  LINES_PLANES_SNIPPETS
} from './lines-planes-snippets';

describe('lines-planes-snippets (VEC-005)', () => {
  it('includes Kenan AY attribution and Section 12.5 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(LINES_PLANES_SNIPPETS[lang]).toContain('Author: Kenan AY');
      expect(LINES_PLANES_SNIPPETS[lang]).toContain(
        'Section 12.5 Lines and Planes in Space'
      );
    }
  });

  it('exports the verified golden output for RayPlane and Dihedral at t=1.00', () => {
    expect(LINES_PLANES_GOLDEN_OUTPUT).toContain(
      'RayPlane (t=1.00): r(t)=(2.00, 2.00, 2.00), dLine=2.236068, tHit=2.000000, dPlane=1.666667'
    );
    expect(LINES_PLANES_GOLDEN_OUTPUT).toContain(
      'Dihedral (t=1.00): r(t)=(4.00, 1.00, 2.00), dLine=3.590110, angle=79.019425 deg, dPlane=1.857143'
    );
  });
});
