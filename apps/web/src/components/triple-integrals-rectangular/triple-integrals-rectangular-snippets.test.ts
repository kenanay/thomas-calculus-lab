import {describe, expect, it} from 'vitest';
import {evaluateTripleIntegralRectangular} from '@calculus/math-core';
import {
  TRIPLE_RECT_GOLDEN_OUTPUT,
  TRIPLE_RECT_SNIPPETS
} from './triple-integrals-rectangular-snippets';

describe('triple-integrals-rectangular polyglot snippets', () => {
  it('provides Kenan AY attributed snippets across Python, TypeScript, C++, and Rust', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(TRIPLE_RECT_SNIPPETS[lang]).toContain('Kenan AY');
      expect(TRIPLE_RECT_SNIPPETS[lang]).toContain('15.5');
    }
  });

  it('matches math-core golden outputs for Tetrahedron6, BoxQuadratic8, and OccupancyDome16', () => {
    const tet = evaluateTripleIntegralRectangular({
      modelId: 'thomas-ex1-tetrahedron-volume',
      gridN: 6,
      sliceAxis: 'z',
      sliceIndex: 0
    });
    const box = evaluateTripleIntegralRectangular({
      modelId: 'thomas-ex3-box-quadratic',
      gridN: 8,
      sliceAxis: 'z',
      sliceIndex: 0
    });
    const dome = evaluateTripleIntegralRectangular({
      modelId: 'ai-3d-occupancy-dome',
      gridN: 8,
      sliceAxis: 'z',
      sliceIndex: 0
    });
    const dome16 = dome.convergenceRows[3]!;

    const expected = [
      `Tetrahedron6: exact=${tet.exactIntegral.toFixed(6)}, vox6=${tet.riemannSum.toFixed(6)}, occ=${tet.occupiedVoxels}, err=${tet.absError.toFixed(6)}`,
      `BoxQuadratic8: exact=${box.exactIntegral.toFixed(6)}, vox8=${box.riemannSum.toFixed(6)}, occ=${box.occupiedVoxels}, err=${box.absError.toFixed(6)}`,
      `OccupancyDome16: exact=${dome.exactIntegral.toFixed(6)}, vox16=${dome16.riemannSum.toFixed(6)}, occ=${dome16.occupiedVoxels}, err=${dome16.absError.toFixed(6)}`
    ].join('\n');

    expect(TRIPLE_RECT_GOLDEN_OUTPUT).toBe(expected);
  });
});
