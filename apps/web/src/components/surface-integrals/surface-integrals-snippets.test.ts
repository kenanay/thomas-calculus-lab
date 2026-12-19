import { describe, expect, it } from 'vitest';
import { evaluateSurfaceIntegrals } from '@calculus/math-core';
import {
  SURF_INT_GOLDEN_OUTPUT,
  SURF_INT_SNIPPETS
} from './surface-integrals-snippets';

describe('surface-integrals polyglot snippets', () => {
  it('provides all four languages and matches TypeScript math-core golden output', () => {
    expect(SURF_INT_SNIPPETS.python).toContain('def eval_point');
    expect(SURF_INT_SNIPPETS.typescript).toContain('evaluateSurfaceIntegrals');
    expect(SURF_INT_SNIPPETS.cpp).toContain('eval_point');
    expect(SURF_INT_SNIPPETS.rust).toContain('fn solve');

    const cases = [
      { label: 'Cone12', modelId: 'thomas-ex1-cone-scalar' as const },
      { label: 'Paraboloid12', modelId: 'thomas-ex2-paraboloid-flux' as const },
      { label: 'CfdCylinder12', modelId: 'ai-cfd-cylinder-flux' as const }
    ];

    const lines = cases.map((c) => {
      const res = evaluateSurfaceIntegrals({
        modelId: c.modelId,
        scaleA: 1.0,
        gridN: 12,
        orientation: 'outward',
        probeUFrac: 0.55,
        probeVFrac: 0.2
      });
      return `${c.label} exactScalar=${res.exactScalar.toFixed(6)} numScalar=${res.numericalScalar.toFixed(6)} exactFlux=${res.exactFlux.toFixed(6)} numFlux=${res.numericalFlux.toFixed(6)} cells=${res.cellCount}`;
    });

    expect(lines.join('\n')).toBe(SURF_INT_GOLDEN_OUTPUT);
  });
});
