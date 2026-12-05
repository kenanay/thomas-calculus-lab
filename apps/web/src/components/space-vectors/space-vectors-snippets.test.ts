import { describe, expect, it } from 'vitest';
import { evaluateSpaceVectorLab } from '@calculus/math-core';
import {
  SPACE_VECTORS_EXPECTED_OUTPUT,
  SPACE_VECTORS_SNIPPETS
} from './space-vectors-snippets';

describe('space-vectors polyglot snippets (Thomas 12.2)', () => {
  it('includes Kenan AY developer attribution across all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(SPACE_VECTORS_SNIPPETS[lang]).toContain('Kenan AY');
      expect(SPACE_VECTORS_SNIPPETS[lang]).toContain('12.2');
    }
  });

  it('matches math-core golden output for VectorCombo and UnitVelocity at k = 1.50', () => {
    const c1 = evaluateSpaceVectorLab({
      modelId: 'displacement-combination',
      k: 1.5
    });
    const c2 = evaluateSpaceVectorLab({
      modelId: 'unit-velocity-decomposition',
      k: 1.5
    });

    const line1 = `VectorCombo (k=1.50): w=(${c1.resultantW.x.toFixed(2)}, ${c1.resultantW.y.toFixed(2)}, ${c1.resultantW.z.toFixed(2)}), |u|=${c1.normU.toFixed(6)}, |w|=${c1.normW.toFixed(6)}, u_hat=(${c1.unitW.x.toFixed(6)}, ${c1.unitW.y.toFixed(6)}, ${c1.unitW.z.toFixed(6)})`;
    const line2 = `UnitVelocity (k=1.50): w=(${c2.resultantW.x.toFixed(2)}, ${c2.resultantW.y.toFixed(2)}, ${c2.resultantW.z.toFixed(2)}), |u|=${c2.normU.toFixed(6)}, |w|=${c2.normW.toFixed(6)}, u_hat=(${c2.unitW.x.toFixed(6)}, ${c2.unitW.y.toFixed(6)}, ${c2.unitW.z.toFixed(6)})`;

    expect(`${line1}\n${line2}`).toBe(SPACE_VECTORS_EXPECTED_OUTPUT);
  });
});
