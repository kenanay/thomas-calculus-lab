import { describe, expect, it } from 'vitest';
import { evaluateTangentPlane } from '@calculus/math-core';
import {
  TANGENT_PLANE_GOLDEN_OUTPUT,
  TANGENT_PLANE_SNIPPETS
} from './tangent-planes-snippets';

describe('tangent-planes polyglot snippets', () => {
  it('provides Kenan AY attributed snippets in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      const code = TANGENT_PLANE_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('Paraboloid');
      expect(code).toContain('SoftplusLoss');
    }
  });

  it('matches math-core golden output for both canonical showcase points', () => {
    const p = evaluateTangentPlane({
      modelId: 'thomas-paraboloid-linearization',
      x0: 1.0,
      y0: 2.0,
      dx: 0.2,
      dy: 0.1
    });
    const s = evaluateTangentPlane({
      modelId: 'softplus-loss-linearization',
      x0: 1.0,
      y0: 0.0,
      dx: 0.2,
      dy: -0.2
    });

    const expected = [
      `Paraboloid: L=${p.linearApproxZ.toFixed(6)}, true=${p.trueZ.toFixed(6)}, dz=${p.differentialDz.toFixed(6)}, err=${p.approxError.toFixed(6)}`,
      `SoftplusLoss: L=${s.linearApproxZ.toFixed(6)}, true=${s.trueZ.toFixed(6)}, dz=${s.differentialDz.toFixed(6)}, err=${s.approxError.toFixed(6)}`
    ].join('\n');

    expect(TANGENT_PLANE_GOLDEN_OUTPUT).toBe(expected);
  });
});
