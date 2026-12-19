import { describe, expect, it } from 'vitest';
import { evaluateConstrainedPartials } from '@calculus/math-core';
import {
  CONSTRAINED_PARTIAL_GOLDEN_OUTPUT,
  CONSTRAINED_PARTIAL_SNIPPETS
} from './constrained-partials-snippets';

describe('constrained-partials polyglot snippets', () => {
  it('provides Kenan AY attributed snippets in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      const code = CONSTRAINED_PARTIAL_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('Paraboloid(2,1,5)');
      expect(code).toContain('ImplicitAI(1,3,1.5)');
    }
  });

  it('matches math-core golden output for Paraboloid and ImplicitAI cases', () => {
    const p1 = evaluateConstrainedPartials({
      modelId: 'thomas-ex1-paraboloid-constraint',
      x: 2.0,
      y: 1.0
    });
    const a2 = evaluateConstrainedPartials({
      modelId: 'ai-implicit-hyperparam-sensitivity',
      x: 1.0,
      y: 3.0
    });

    const expected = [
      `Paraboloid(2,1,5): fx=${p1.fx.toFixed(6)}, (dw/dx)_y=${p1.dwDxYFixed.toFixed(6)}, (dw/dx)_z=${p1.dwDxZFixed.toFixed(6)}, cyclic=${p1.cyclicProduct.toFixed(6)}`,
      `ImplicitAI(1,3,1.5): fx=${a2.fx.toFixed(6)}, (dw/dx)_y=${a2.dwDxYFixed.toFixed(6)}, (dw/dx)_z=${a2.dwDxZFixed.toFixed(6)}, cyclic=${a2.cyclicProduct.toFixed(6)}`
    ].join('\n');

    expect(CONSTRAINED_PARTIAL_GOLDEN_OUTPUT).toBe(expected);
  });
});
