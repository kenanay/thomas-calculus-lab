import { describe, expect, it } from 'vitest';
import { evaluateCrossProduct } from '@calculus/math-core';
import {
  CROSS_PRODUCT_EXPECTED_OUTPUT,
  CROSS_PRODUCT_SNIPPETS
} from './cross-product-snippets';

describe('cross-product polyglot snippets (Thomas 12.4)', () => {
  it('includes Kenan AY attribution and identical golden cases in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      const code = CROSS_PRODUCT_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('SurfaceNormal (t=1.00)');
      expect(code).toContain('BoxProduct (t=1.00)');
    }
  });

  it('matches math-core evaluation at t = 1.00', () => {
    const r1 = evaluateCrossProduct({
      modelId: 'surface-normal-area',
      t: 1.0
    });
    const r2 = evaluateCrossProduct({
      modelId: 'parallelepiped-box-volume',
      t: 1.0
    });

    const line1 = `SurfaceNormal (t=1.00): uXv=(${r1.crossUV.x.toFixed(2)}, ${r1.crossUV.y.toFixed(2)}, ${r1.crossUV.z.toFixed(2)}), area=${r1.parallelogramArea.toFixed(6)}, tri=${r1.triangleArea.toFixed(6)}, boxVol=${r1.boxVolume.toFixed(6)}`;
    const line2 = `BoxProduct (t=1.00): uXv=(${r2.crossUV.x.toFixed(2)}, ${r2.crossUV.y.toFixed(2)}, ${r2.crossUV.z.toFixed(2)}), area=${r2.parallelogramArea.toFixed(6)}, tri=${r2.triangleArea.toFixed(6)}, boxVol=${r2.boxVolume.toFixed(6)}`;

    expect(`${line1}\n${line2}`).toBe(CROSS_PRODUCT_EXPECTED_OUTPUT);
  });
});
