import { describe, expect, it } from 'vitest';
import {
  MULTIVARIABLE_LIMITS_GOLDEN_OUTPUT,
  MULTIVARIABLE_LIMITS_SNIPPETS
} from './multivariable-limits-snippets';

describe('multivariable-limits-snippets (PDR-002)', () => {
  it('includes Kenan AY attribution and Section 14.2 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(MULTIVARIABLE_LIMITS_SNIPPETS[lang]).toContain('Author: Kenan AY');
      expect(MULTIVARIABLE_LIMITS_SNIPPETS[lang]).toContain(
        'Section 14.2 Limits and Continuity in Higher Dimensions'
      );
    }
  });

  it('exports verified golden output for ParabolicTrap and RadialSinc at t=0.50', () => {
    expect(MULTIVARIABLE_LIMITS_GOLDEN_OUTPUT).toContain(
      'ParabolicTrap (t=0.50): f(t,t)=0.800000 (lim=0.000000), f(t,t^2)=1.000000 (lim=1.000000), exists=false'
    );
    expect(MULTIVARIABLE_LIMITS_GOLDEN_OUTPUT).toContain(
      'RadialSinc (t=0.50): f(t,t)=0.958851 (lim=1.000000), f(t,t^2)=0.983803 (lim=1.000000), exists=true'
    );
  });
});
