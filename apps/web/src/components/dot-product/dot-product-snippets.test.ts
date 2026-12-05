import { describe, expect, it } from 'vitest';
import { evaluateDotProduct } from '@calculus/math-core';
import {
  DOT_PRODUCT_EXPECTED_OUTPUT,
  DOT_PRODUCT_SNIPPETS
} from './dot-product-snippets';

describe('dot-product polyglot snippets (Thomas 12.3)', () => {
  it('includes Kenan AY attribution and identical golden cases in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      const code = DOT_PRODUCT_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('AngleProj3D (t=2.00)');
      expect(code).toContain('WorkTransfer (t=2.00)');
    }
  });

  it('matches math-core evaluation at t = 2.00', () => {
    const r1 = evaluateDotProduct({
      modelId: 'angle-projection-3d',
      t: 2.0
    });
    const r2 = evaluateDotProduct({
      modelId: 'mechanical-work-transfer',
      t: 2.0
    });

    const line1 = `AngleProj3D (t=2.00): u.v=${r1.dotProduct.toFixed(6)}, cos=${r1.cosineTheta.toFixed(6)}, deg=${r1.angleDegrees.toFixed(6)}, comp=${r1.scalarComp.toFixed(6)}, proj=(${r1.projectionP.x.toFixed(2)}, ${r1.projectionP.y.toFixed(2)}, ${r1.projectionP.z.toFixed(2)})`;
    const line2 = `WorkTransfer (t=2.00): u.v=${r2.dotProduct.toFixed(6)}, cos=${r2.cosineTheta.toFixed(6)}, deg=${r2.angleDegrees.toFixed(6)}, comp=${r2.scalarComp.toFixed(6)}, proj=(${r2.projectionP.x.toFixed(2)}, ${r2.projectionP.y.toFixed(2)}, ${r2.projectionP.z.toFixed(2)})`;

    expect(`${line1}\n${line2}`).toBe(DOT_PRODUCT_EXPECTED_OUTPUT);
  });
});
