import { describe, expect, it } from 'vitest';
import {
  CONIC_SECTIONS_EXPECTED_OUTPUT,
  CONIC_SECTIONS_SNIPPETS
} from './conic-sections-snippets';

describe('conic-sections polyglot code snippets', () => {
  it('includes Kenan AY attribution and Section 11.6 reference in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(CONIC_SECTIONS_SNIPPETS[lang]).toContain('Kenan AY');
      expect(CONIC_SECTIONS_SNIPPETS[lang]).toContain('11.6');
    }
  });

  it('produces identical golden output for Ellipse and Hyperbola at u = 0.60', () => {
    expect(CONIC_SECTIONS_EXPECTED_OUTPUT).toContain(
      'Ellipse (u=0.60): e=0.600000, xy=(4.126678, 2.258570), PF1+PF2=10.000000, PF2/PD2=0.600000'
    );
    expect(CONIC_SECTIONS_EXPECTED_OUTPUT).toContain(
      'Hyperbola (u=0.60): e=1.500000, xy=(2.370930, 1.423601), |PF1-PF2|=4.000000, PF2/PD2=1.500000'
    );
  });
});

