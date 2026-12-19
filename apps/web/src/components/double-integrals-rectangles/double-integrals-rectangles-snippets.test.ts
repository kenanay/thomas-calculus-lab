import { describe, expect, it } from 'vitest';
import { evaluateDoubleRectIntegral } from '@calculus/math-core';
import {
  DOUBLE_RECT_GOLDEN_OUTPUT,
  DOUBLE_RECT_SNIPPETS
} from './double-integrals-rectangles-snippets';

describe('double-integrals-rectangles polyglot snippets', () => {
  it('provides Kenan AY attributed snippets in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      const code = DOUBLE_RECT_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('ParaboloidVol');
      expect(code).toContain('Density2D');
    }
  });

  it('matches math-core golden output for ParaboloidVol and Density2D', () => {
    const p = evaluateDoubleRectIntegral({
      modelId: 'thomas-ex1-paraboloid-volume',
      gridX: 4,
      gridY: 4,
      order: 'dy-dx',
      sampleRule: 'midpoint',
      sliceFraction: 0.5
    });
    const d = evaluateDoubleRectIntegral({
      modelId: 'ai-2d-density-marginal',
      gridX: 8,
      gridY: 8,
      order: 'dy-dx',
      sampleRule: 'midpoint',
      sliceFraction: 0.5
    });

    const expected = [
      `ParaboloidVol: exact=${p.exactIntegral.toFixed(6)}, mid4x4=${p.riemannSum.toFixed(6)}, err=${p.absError.toFixed(6)}`,
      `Density2D: exact=${d.exactIntegral.toFixed(6)}, mid8x8=${d.riemannSum.toFixed(6)}, err=${d.absError.toFixed(6)}`
    ].join('\n');

    expect(DOUBLE_RECT_GOLDEN_OUTPUT).toBe(expected);
  });
});
