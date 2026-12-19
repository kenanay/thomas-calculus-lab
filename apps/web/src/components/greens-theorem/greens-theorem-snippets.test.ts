import {describe, expect, it} from 'vitest';
import {evaluateGreensTheorem} from '@calculus/math-core';
import {
  GREENS_GOLDEN_OUTPUT,
  GREENS_SNIPPETS
} from './greens-theorem-snippets';

describe('VCA-004 · Polyglot Green’s Theorem code twins', () => {
  it('provides all 4 language snippets with Kenan AY attribution and §16.4 reference', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(GREENS_SNIPPETS[lang]).toContain('Kenan AY');
      expect(GREENS_SNIPPETS[lang]).toContain('16.4');
    }
  });

  it('matches math-core outputs to 6 decimals against the verified golden output', () => {
    const rc = evaluateGreensTheorem({
      modelId: 'thomas-ex1-rectangle-shear-spin',
      formMode: 'circulation-curl',
      scaleA: 1,
      gridN: 12
    });
    const rf = evaluateGreensTheorem({
      modelId: 'thomas-ex1-rectangle-shear-spin',
      formMode: 'flux-divergence',
      scaleA: 1,
      gridN: 12
    });
    const df = evaluateGreensTheorem({
      modelId: 'thomas-ex2-disk-nonlinear-curl',
      formMode: 'flux-divergence',
      scaleA: 1,
      gridN: 12
    });
    const tg = evaluateGreensTheorem({
      modelId: 'ai-vorticity-circulation-cfd',
      formMode: 'circulation-curl',
      scaleA: 1,
      gridN: 12
    });

    const computed = [
      `RectGreen12: circB=${rc.boundarySum.toFixed(6)}, circI=${rc.interiorSum.toFixed(6)}, fluxB=${rf.boundarySum.toFixed(6)}, fluxI=${rf.interiorSum.toFixed(6)}`,
      `DiskFlux12: exact=${df.exactValue.toFixed(6)}, fluxB=${df.boundarySum.toFixed(6)}, fluxI=${df.interiorSum.toFixed(6)}`,
      `TaylorGreenCFD12: exact=${tg.exactValue.toFixed(6)}, circB=${tg.boundarySum.toFixed(6)}, circI=${tg.interiorSum.toFixed(6)}`
    ].join('\n');

    expect(computed).toBe(GREENS_GOLDEN_OUTPUT);
  });
});
