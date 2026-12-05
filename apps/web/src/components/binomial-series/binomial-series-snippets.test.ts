import { describe, expect, it } from 'vitest';
import {
  BINOMIAL_SERIES_EXPECTED_OUTPUT,
  BINOMIAL_SERIES_SNIPPETS
} from './binomial-series-snippets';

describe('binomial-series polyglot snippets', () => {
  it('includes Kenan AY attribution and Section 10.10 reference across all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(BINOMIAL_SERIES_SNIPPETS[lang]).toContain('Kenan AY');
      expect(BINOMIAL_SERIES_SNIPPETS[lang]).toContain('10.10');
    }
    expect(BINOMIAL_SERIES_EXPECTED_OUTPUT).toContain('P_4 = 1.224121');
    expect(BINOMIAL_SERIES_EXPECTED_OUTPUT).toContain('P_4 = 0.821777');
    expect(BINOMIAL_SERIES_EXPECTED_OUTPUT).toContain('S_4 = 0.461281');
  });
});

