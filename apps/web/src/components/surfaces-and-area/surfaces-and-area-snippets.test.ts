import { describe, expect, it } from 'vitest';
import { evaluateSurfacesAndArea } from '@calculus/math-core';
import {
  SURF_AREA_GOLDEN_OUTPUT,
  SURF_AREA_SNIPPETS
} from './surfaces-and-area-snippets';

describe('surfaces-and-area polyglot snippets', () => {
  it('provides all four languages and matches TypeScript math-core golden output', () => {
    expect(SURF_AREA_SNIPPETS.python).toContain('def eval_surface');
    expect(SURF_AREA_SNIPPETS.typescript).toContain('evaluateSurfacesAndArea');
    expect(SURF_AREA_SNIPPETS.cpp).toContain('tri_area');
    expect(SURF_AREA_SNIPPETS.rust).toContain('fn solve');

    const cases = [
      { label: 'Cone12', modelId: 'thomas-ex1-cone-frustum' as const },
      { label: 'Paraboloid12', modelId: 'thomas-ex3-paraboloid-cap' as const },
      { label: 'TorusMesh12', modelId: 'ai-torus-mesh-geometry' as const }
    ];

    const lines = cases.map((c) => {
      const res = evaluateSurfacesAndArea({
        modelId: c.modelId,
        scaleA: 1.0,
        gridN: 12,
        probeUFrac: 0.55,
        probeVFrac: 0.2
      });
      return `${c.label} exact=${res.exactArea.toFixed(6)} param=${res.parametricArea.toFixed(6)} mesh=${res.meshTriangleArea.toFixed(6)} tris=${res.triangleCount}`;
    });

    expect(lines.join('\n')).toBe(SURF_AREA_GOLDEN_OUTPUT);
  });
});
