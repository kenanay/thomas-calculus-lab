import { describe, expect, it } from 'vitest';
import {
  ACCELERATION_COMPONENTS_GOLDEN_OUTPUT,
  ACCELERATION_COMPONENTS_SNIPPETS
} from './acceleration-components-snippets';

describe('acceleration-components-snippets (VVF-005)', () => {
  it('includes Kenan AY attribution and Section 13.5 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(ACCELERATION_COMPONENTS_SNIPPETS[lang]).toContain(
        'Author: Kenan AY'
      );
      expect(ACCELERATION_COMPONENTS_SNIPPETS[lang]).toContain(
        'Section 13.5 Tangential and Normal Components of Acceleration'
      );
    }
  });

  it('exports verified golden output for TwistedCubic and Helix345 at t=1.00', () => {
    expect(ACCELERATION_COMPONENTS_GOLDEN_OUTPUT).toContain(
      'TwistedCubic (t=1.00): speed=3.000000, a_T=4.000000, a_N=2.000000, kappa=0.222222, tau=0.222222'
    );
    expect(ACCELERATION_COMPONENTS_GOLDEN_OUTPUT).toContain(
      'Helix345 (t=1.00): speed=5.000000, a_T=0.000000, a_N=3.000000, kappa=0.120000, tau=0.160000'
    );
  });
});
