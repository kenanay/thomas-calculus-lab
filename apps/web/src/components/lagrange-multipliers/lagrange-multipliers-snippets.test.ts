import { describe, expect, it } from 'vitest';
import {
  evaluateLagrangeMultiplier,
  getLagrangeModel
} from '@calculus/math-core';
import {
  LAGRANGE_GOLDEN_OUTPUT,
  LAGRANGE_SNIPPETS
} from './lagrange-multipliers-snippets';

describe('lagrange-multipliers polyglot snippets', () => {
  it('provides Kenan AY attributed snippets in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      const code = LAGRANGE_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('ThomasEx1Max');
      expect(code).toContain('RidgeL2Min');
    }
  });

  it('matches math-core golden output for Thomas Example 1 and Ridge L2 constrained minimum', () => {
    const t1 = evaluateLagrangeMultiplier({
      modelId: 'thomas-ex1-hyperbola-ellipse',
      angleDeg: 45
    });
    const ridgeSpec = getLagrangeModel('ai-ridge-l2-constraint');
    const r2 = evaluateLagrangeMultiplier({
      modelId: ridgeSpec.id,
      angleDeg: ridgeSpec.defaultAngleDeg
    });

    const c1 = Math.abs(t1.collinearityCross) < 1e-9 ? 0 : t1.collinearityCross;
    const c2 = Math.abs(r2.collinearityCross) < 1e-9 ? 0 : r2.collinearityCross;

    const expected = [
      `ThomasEx1Max: x=${t1.x.toFixed(6)}, y=${t1.y.toFixed(6)}, f=${t1.fVal.toFixed(6)}, lambda=${t1.effectiveLambda.toFixed(6)}, cross=${c1.toFixed(6)}`,
      `RidgeL2Min: x=${r2.x.toFixed(6)}, y=${r2.y.toFixed(6)}, f=${r2.fVal.toFixed(6)}, lambda=${r2.effectiveLambda.toFixed(6)}, cross=${c2.toFixed(6)}`
    ].join('\n');

    expect(LAGRANGE_GOLDEN_OUTPUT).toBe(expected);
  });
});
