import { describe, expect, it } from 'vitest';
import { evaluateStokesTheorem } from '@calculus/math-core';
import {
  STOKES_GOLDEN_OUTPUT,
  STOKES_SNIPPETS
} from './stokes-theorem-snippets';

describe('stokes-theorem polyglot snippets', () => {
  it('provides all four languages and matches TypeScript math-core golden output', () => {
    expect(STOKES_SNIPPETS.python).toContain('def solve');
    expect(STOKES_SNIPPETS.typescript).toContain('evaluateStokesTheorem');
    expect(STOKES_SNIPPETS.cpp).toContain('std::fabs');
    expect(STOKES_SNIPPETS.rust).toContain('fn solve');

    const cases = [
      { label: 'Hemisphere12', modelId: 'thomas-ex1-hemisphere-swirl' as const },
      { label: 'Paraboloid12', modelId: 'thomas-ex2-paraboloid-cap' as const },
      { label: 'VortexCoil12', modelId: 'ai-3d-vortex-coil' as const }
    ];

    const lines = cases.map((c) => {
      const res = evaluateStokesTheorem({
        modelId: c.modelId,
        scaleA: 1.0,
        gridN: 12,
        orientation: 'ccw-up',
        probeUFrac: 0.55,
        probeVFrac: 0.2
      });
      return `${c.label} exact=${res.exactValue.toFixed(6)} boundary=${res.boundaryCirculation.toFixed(6)} surface=${res.surfaceCurlFlux.toFixed(6)} gap=${res.stokesGap.toFixed(6)}`;
    });

    expect(lines.join('\n')).toBe(STOKES_GOLDEN_OUTPUT);
  });
});
