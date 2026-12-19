import {describe, expect, it} from 'vitest';
import {evaluateAreaDoubleIntegration} from '@calculus/math-core';
import {
  AREA_DOUBLE_GOLDEN_OUTPUT,
  AREA_DOUBLE_SNIPPETS
} from './area-double-integration-snippets';

describe('area-double-integration polyglot snippets', () => {
  it('provides Kenan AY attributed snippets across Python, TypeScript, C++, and Rust', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(AREA_DOUBLE_SNIPPETS[lang]).toContain('Kenan AY');
      expect(AREA_DOUBLE_SNIPPETS[lang]).toContain('15.3');
    }
  });

  it('matches math-core golden outputs for ParabolaLens, HorizontalStrip, and QuarterEllipseAI', () => {
    const lens = evaluateAreaDoubleIntegration({
      modelId: 'thomas-ex1-parabola-lens',
      gridN: 12,
      order: 'dy-dx',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });
    const horiz = evaluateAreaDoubleIntegration({
      modelId: 'thomas-ex2-horizontal-strip',
      gridN: 16,
      order: 'dx-dy',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });
    const ellipse = evaluateAreaDoubleIntegration({
      modelId: 'ai-area-normalization-ellipse',
      gridN: 16,
      order: 'dy-dx',
      fillMode: 'midpoint',
      stripFraction: 0.5
    });

    const expected = [
      `ParabolaLens: exact=${lens.exactArea.toFixed(6)}, inner12x12=${lens.innerArea.toFixed(6)}, mid12x12=${lens.midpointArea.toFixed(6)}, outer12x12=${lens.outerArea.toFixed(6)}, p_unif=${lens.exactUniformDensity.toFixed(6)}`,
      `HorizontalStrip: exact=${horiz.exactArea.toFixed(6)}, inner16x16=${horiz.innerArea.toFixed(6)}, mid16x16=${horiz.midpointArea.toFixed(6)}, outer16x16=${horiz.outerArea.toFixed(6)}`,
      `QuarterEllipseAI: exact=${ellipse.exactArea.toFixed(6)}, mid16x16=${ellipse.midpointArea.toFixed(6)}, p_unif=${ellipse.exactUniformDensity.toFixed(6)}, p_est=${ellipse.estimatedUniformDensity.toFixed(6)}`
    ].join('\n');

    expect(AREA_DOUBLE_GOLDEN_OUTPUT).toBe(expected);
  });
});
