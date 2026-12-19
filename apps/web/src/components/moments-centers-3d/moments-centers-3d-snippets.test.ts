import {describe, expect, it} from 'vitest';
import {evaluateMomentsCenters3D} from '@calculus/math-core';
import {
  MOMENTS_3D_GOLDEN_OUTPUT,
  MOMENTS_3D_SNIPPETS
} from './moments-centers-3d-snippets';

describe('moments-centers-3d polyglot snippets', () => {
  it('provides Kenan AY attributed snippets across Python, TypeScript, C++, and Rust', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(MOMENTS_3D_SNIPPETS[lang]).toContain('Kenan AY');
      expect(MOMENTS_3D_SNIPPETS[lang]).toContain('15.6');
    }
  });

  it('matches math-core golden outputs for CubeZGrad, TetraDensity, and AISpatialAttn', () => {
    const c = evaluateMomentsCenters3D({
      modelId: 'thomas-ex1-cube-z-gradient',
      alpha: 2,
      gridN: 8
    });
    const t = evaluateMomentsCenters3D({
      modelId: 'thomas-ex3-tetrahedron-density',
      alpha: 2,
      gridN: 8
    });
    const a = evaluateMomentsCenters3D({
      modelId: 'ai-weighted-spatial-attention',
      alpha: 2,
      gridN: 8
    });

    const expected = [
      `CubeZGrad: M=${c.exactMass.toFixed(6)}, zBarExact=${c.exactZBar.toFixed(6)}, zBarVox=${c.voxelZBar.toFixed(6)}, IzExact=${c.exactIz.toFixed(6)}, IzVox=${c.voxelIz.toFixed(6)}`,
      `TetraDensity: MExact=${t.exactMass.toFixed(6)}, xBarExact=${t.exactXBar.toFixed(6)}, zBarExact=${t.exactZBar.toFixed(6)}, zBarVox=${t.voxelZBar.toFixed(6)}`,
      `AISpatialAttn: M=${a.exactMass.toFixed(6)}, xBar=${a.exactXBar.toFixed(6)}, yBar=${a.exactYBar.toFixed(6)}, zBar=${a.exactZBar.toFixed(6)}, zBarVox=${a.voxelZBar.toFixed(6)}`
    ].join('\n');

    expect(MOMENTS_3D_GOLDEN_OUTPUT).toBe(expected);
  });
});
