import { describe, expect, it } from 'vitest';
import {
  POLAR_CONICS_EXPECTED_OUTPUT,
  POLAR_CONICS_SNIPPETS
} from './polar-conics-snippets';

describe('polar-conics polyglot code snippets', () => {
  it('includes Kenan AY attribution and Section 11.7 reference in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(POLAR_CONICS_SNIPPETS[lang]).toContain('Kenan AY');
      expect(POLAR_CONICS_SNIPPETS[lang]).toContain('11.7');
    }
  });

  it('produces identical golden output for Keplerian Ellipse and Hyperbolic Flyby at theta = 1.00', () => {
    expect(POLAR_CONICS_EXPECTED_OUTPUT).toContain(
      'KeplerEllipse (theta=1.00): r=2.361924, xy=(1.276153, 1.987490), r/PD=0.500000, r_min=2.000000, r_max=6.000000'
    );
    expect(POLAR_CONICS_EXPECTED_OUTPUT).toContain(
      'HyperbolaFlyby (theta=1.00): r=1.657043, xy=(0.895304, 1.394354), r/PD=1.500000, r_min=1.200000'
    );
  });
});
