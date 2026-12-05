import { describe, expect, it } from 'vitest';
import { simulateTaylorConvergence } from '@calculus/math-core';
import { TAYLOR_CONVERGENCE_SNIPPETS } from './taylor-convergence-snippets';

describe('taylor-convergence-snippets (Polyglot Code Twins)', () => {
  it('contains Python, TypeScript, C++, and Rust snippets with Kenan AY attribution and identical golden output', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = TAYLOR_CONVERGENCE_SNIPPETS[lang];
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.expectedOutput).toContain(
        'Taylor Remainder exp(1.00) (n=6): P_6 = 2.718056, |R_6| = 0.000226 <= Bound_6 = 0.000539 (M=2.7183)'
      );
      expect(snippet.expectedOutput).toContain(
        'Taylor Remainder sin(1.00) (n=6): P_6 = 0.841667, |R_6| = 0.000196 <= Bound_6 = 0.000198 (M=1.0000)'
      );
    }
  });

  it('matches math-core simulation output for the golden cases at x=1.0, n=6', () => {
    const expRes = simulateTaylorConvergence({
      modelId: 'remainder-exp',
      xValue: 1.0,
      orderN: 6,
    });
    expect(expRes.polynomialAtN.toFixed(6)).toBe('2.718056');
    expect(expRes.trueAbsErrorAtN.toFixed(6)).toBe('0.000226');
    expect(expRes.theorem24BoundAtN!.toFixed(6)).toBe('0.000539');

    const sinRes = simulateTaylorConvergence({
      modelId: 'remainder-sin',
      xValue: 1.0,
      orderN: 6,
    });
    expect(sinRes.polynomialAtN.toFixed(6)).toBe('0.841667');
    expect(sinRes.trueAbsErrorAtN.toFixed(6)).toBe('0.000196');
    expect(sinRes.theorem24BoundAtN!.toFixed(6)).toBe('0.000198');
  });
});

