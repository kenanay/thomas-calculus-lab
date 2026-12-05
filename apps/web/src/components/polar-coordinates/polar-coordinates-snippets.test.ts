import { describe, expect, it } from 'vitest';
import {
  POLAR_COORDINATES_EXPECTED_OUTPUT,
  POLAR_COORDINATES_SNIPPETS
} from './polar-coordinates-snippets';

describe('polar-coordinates polyglot snippets', () => {
  it('includes Kenan AY attribution and Section 11.3 reference across all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(POLAR_COORDINATES_SNIPPETS[lang]).toContain('Kenan AY');
      expect(POLAR_COORDINATES_SNIPPETS[lang]).toContain('11.3');
    }
    expect(POLAR_COORDINATES_EXPECTED_OUTPUT).toContain('x=1.080605');
    expect(POLAR_COORDINATES_EXPECTED_OUTPUT).toContain('r_4cos=2.161209');
  });
});

