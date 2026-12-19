import { describe, expect, it } from 'vitest';
import { evaluateDivergenceTheorem } from '@calculus/math-core';
import {
  DIV_GOLDEN_OUTPUT,
  DIV_SNIPPETS
} from './divergence-theorem-snippets';

describe('divergence-theorem polyglot snippets', () => {
  it('provides all four languages and matches TypeScript math-core golden output', () => {
    expect(DIV_SNIPPETS.python).toContain('def solve_box');
    expect(DIV_SNIPPETS.typescript).toContain('evaluateDivergenceTheorem');
    expect(DIV_SNIPPETS.cpp).toContain('solve_sphere');
    expect(DIV_SNIPPETS.rust).toContain('fn solve_box');

    const cases = [
      { label: 'Box10', modelId: 'thomas-ex1-box-expansion' as const },
      { label: 'Sphere10', modelId: 'thomas-ex2-sphere-cubic' as const },
      { label: 'Conservation10', modelId: 'ai-conservation-gauss-law' as const }
    ];

    const lines = cases.map((c) => {
      const res = evaluateDivergenceTheorem({
        modelId: c.modelId,
        scaleA: 1.0,
        gridN: 10,
        fieldSign: 'source',
        probeFrac: 0.55
      });
      return `${c.label} exact=${res.exactValue.toFixed(6)} surface=${res.surfaceFlux.toFixed(6)} volume=${res.volumeDiv.toFixed(6)} gap=${res.gaussGap.toFixed(6)}`;
    });

    expect(lines.join('\n')).toBe(DIV_GOLDEN_OUTPUT);
  });
});
