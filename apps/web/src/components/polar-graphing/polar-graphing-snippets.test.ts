import { describe, expect, it } from 'vitest';
import {
  POLAR_GRAPHING_EXPECTED_OUTPUT,
  POLAR_GRAPHING_SNIPPETS
} from './polar-graphing-snippets';

describe('polar-graphing polyglot snippets', () => {
  it('includes Kenan AY attribution and Section 11.4 reference across all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(POLAR_GRAPHING_SNIPPETS[lang]).toContain('Kenan AY');
      expect(POLAR_GRAPHING_SNIPPETS[lang]).toContain('11.4');
    }
    expect(POLAR_GRAPHING_EXPECTED_OUTPUT).toContain('r=1.080605');
    expect(POLAR_GRAPHING_EXPECTED_OUTPUT).toContain('dy/dx=0.191644');
  });
});

