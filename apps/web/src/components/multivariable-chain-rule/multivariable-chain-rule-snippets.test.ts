import { describe, expect, it } from 'vitest';
import {
  MULTIVARIABLE_CHAIN_RULE_GOLDEN_OUTPUT,
  MULTIVARIABLE_CHAIN_RULE_SNIPPETS
} from './multivariable-chain-rule-snippets';

describe('multivariable-chain-rule-snippets (PDR-004)', () => {
  it('includes Kenan AY attribution and Section 14.4 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(MULTIVARIABLE_CHAIN_RULE_SNIPPETS[lang]).toContain(
        'Author: Kenan AY'
      );
      expect(MULTIVARIABLE_CHAIN_RULE_SNIPPETS[lang]).toContain(
        'Section 14.4 The Chain Rule'
      );
    }
  });

  it('exports verified golden output for ThomasEx1 and ResidualBackprop', () => {
    expect(MULTIVARIABLE_CHAIN_RULE_GOLDEN_OUTPUT).toContain(
      'ThomasEx1 (t=0.50): w=0.420735, branch_x=-0.229849, branch_y=0.770151, dw/dt=0.540302'
    );
    expect(MULTIVARIABLE_CHAIN_RULE_GOLDEN_OUTPUT).toContain(
      'ResidualBackprop (t=1.00, s=1.00): L=0.028419, branch_a=-0.100124, branch_b=-0.238406, dL/dt=-0.338530'
    );
  });
});
