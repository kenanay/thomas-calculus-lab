import {describe, expect, it} from 'vitest';
import {evaluateDoubleIntegralGeneral} from '@calculus/math-core';
import {
  DOUBLE_GENERAL_GOLDEN_OUTPUT,
  DOUBLE_GENERAL_SNIPPETS
} from './double-integrals-general-snippets';

describe('double-integrals-general polyglot snippets', () => {
  it('provides Kenan AY attributed snippets across Python, TypeScript, C++, and Rust', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(DOUBLE_GENERAL_SNIPPETS[lang]).toContain('Kenan AY');
      expect(DOUBLE_GENERAL_SNIPPETS[lang]).toContain('15.2');
    }
  });

  it('matches math-core golden outputs across PrismTriangle, OrderReversal, and AIProbCurved', () => {
    const prismMid = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex1-prism-triangle',
      gridN: 8,
      order: 'dy-dx',
      maskRule: 'midpoint-mask',
      sliceFraction: 0.5
    });
    const prismStrict = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex1-prism-triangle',
      gridN: 8,
      order: 'dy-dx',
      maskRule: 'strict-inside',
      sliceFraction: 0.5
    });
    const prismOuter = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex1-prism-triangle',
      gridN: 8,
      order: 'dy-dx',
      maskRule: 'any-overlap',
      sliceFraction: 0.5
    });
    const orderRev = evaluateDoubleIntegralGeneral({
      modelId: 'thomas-ex4-order-reversal',
      gridN: 16,
      order: 'dy-dx',
      maskRule: 'midpoint-mask',
      sliceFraction: 0.5
    });
    const aiProb = evaluateDoubleIntegralGeneral({
      modelId: 'ai-irregular-simplex-prob',
      gridN: 16,
      order: 'dy-dx',
      maskRule: 'midpoint-mask',
      sliceFraction: 0.5
    });

    const expected = [
      `PrismTriangle: exact=${prismMid.exactIntegral.toFixed(6)}, mid8x8=${prismMid.riemannSum.toFixed(6)}, strict8x8=${prismStrict.riemannSum.toFixed(6)}, outer8x8=${prismOuter.riemannSum.toFixed(6)}, err=${prismMid.absError.toFixed(6)}`,
      `OrderReversal: exact=${orderRev.exactIntegral.toFixed(6)}, mid16x16=${orderRev.riemannSum.toFixed(6)}, err=${orderRev.absError.toFixed(6)}`,
      `AIProbCurved: exact=${aiProb.exactIntegral.toFixed(6)}, mid16x16=${aiProb.riemannSum.toFixed(6)}, err=${aiProb.absError.toFixed(6)}`
    ].join('\n');

    expect(DOUBLE_GENERAL_GOLDEN_OUTPUT).toBe(expected);
  });
});
