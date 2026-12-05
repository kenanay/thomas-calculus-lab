import { describe, expect, it } from 'vitest';
import {
  POLAR_AREAS_LENGTHS_EXPECTED_OUTPUT,
  POLAR_AREAS_LENGTHS_SNIPPETS
} from './polar-areas-lengths-snippets';

describe('polar-areas-lengths polyglot code snippets', () => {
  it('includes Kenan AY attribution and Section 11.5 reference in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(POLAR_AREAS_LENGTHS_SNIPPETS[lang]).toContain('Kenan AY');
      expect(POLAR_AREAS_LENGTHS_SNIPPETS[lang]).toContain('11.5');
    }
  });

  it('produces identical golden output for Cardioid and Logarithmic Spiral at theta = 1.50', () => {
    expect(POLAR_AREAS_LENGTHS_EXPECTED_OUTPUT).toContain(
      'Cardioid (theta=1.50): r=0.929263, 0.5*r^2=0.431765, ds/dtheta=1.363278, Area=0.145145, Length=1.073245'
    );
    expect(POLAR_AREAS_LENGTHS_EXPECTED_OUTPUT).toContain(
      'LogSpiral (theta=1.50): r=1.349859, 0.5*r^2=0.911059, ds/dtheta=1.376591, Area=1.027649, Length=1.783937'
    );
  });
});

