import { describe, expect, it } from 'vitest';
import { simulateTaylorMaclaurin } from '@calculus/math-core';
import { TAYLOR_MACLAURIN_SNIPPETS } from './taylor-maclaurin-snippets';

describe('taylor-maclaurin-snippets (Polyglot Code Twins)', () => {
  it('contains Python, TypeScript, C++, and Rust snippets with Kenan AY attribution and identical golden output', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = TAYLOR_MACLAURIN_SNIPPETS[lang];
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.expectedOutput).toContain(
        'Maclaurin exp(1.00) (n=6): P_6 = 2.7181, f(x) = 2.7183, |f - P_6| = 0.0002'
      );
      expect(snippet.expectedOutput).toContain(
        'Maclaurin sin(1.00) (n=6): P_6 = 0.8417, f(x) = 0.8415, |f - P_6| = 0.0002'
      );
      expect(snippet.expectedOutput).toContain(
        'Maclaurin cos(1.00) (n=6): P_6 = 0.5403, f(x) = 0.5403, |f - P_6| = 0.0000'
      );
    }
  });

  it('matches math-core simulation output for the golden cases at x=1.0, n=6', () => {
    const expRes = simulateTaylorMaclaurin({
      modelId: 'maclaurin-exp',
      xValue: 1.0,
      orderN: 6,
    });
    expect(expRes.polynomialAtN.toFixed(4)).toBe('2.7181');
    expect(expRes.exactFx.toFixed(4)).toBe('2.7183');
    expect(expRes.absErrorAtN.toFixed(4)).toBe('0.0002');

    const sinRes = simulateTaylorMaclaurin({
      modelId: 'maclaurin-sin',
      xValue: 1.0,
      orderN: 6,
    });
    expect(sinRes.polynomialAtN.toFixed(4)).toBe('0.8417');
    expect(sinRes.exactFx.toFixed(4)).toBe('0.8415');
    expect(sinRes.absErrorAtN.toFixed(4)).toBe('0.0002');

    const cosRes = simulateTaylorMaclaurin({
      modelId: 'maclaurin-cos',
      xValue: 1.0,
      orderN: 6,
    });
    expect(cosRes.polynomialAtN.toFixed(4)).toBe('0.5403');
    expect(cosRes.exactFx.toFixed(4)).toBe('0.5403');
    expect(cosRes.absErrorAtN.toFixed(4)).toBe('0.0000');
  });
});

