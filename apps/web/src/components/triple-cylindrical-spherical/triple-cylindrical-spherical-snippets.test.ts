import {describe, expect, it} from 'vitest';
import {evaluateTripleCylindricalSpherical} from '@calculus/math-core';
import {
  TRIPLE_COORD_GOLDEN_OUTPUT,
  TRIPLE_COORD_SNIPPETS
} from './triple-cylindrical-spherical-snippets';

describe('triple-cylindrical-spherical polyglot snippets', () => {
  it('provides Kenan AY attributed snippets across Python, TypeScript, C++, and Rust', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(TRIPLE_COORD_SNIPPETS[lang]).toContain('Kenan AY');
      expect(TRIPLE_COORD_SNIPPETS[lang]).toContain('15.7');
    }
  });

  it('matches math-core golden outputs for IceCreamCone10, ParaboloidCyl12, and AISphericalPDF10', () => {
    const cone = evaluateTripleCylindricalSpherical({
      modelId: 'thomas-ex1-ice-cream-cone',
      coordSystem: 'spherical',
      gridN: 10,
      probePhiDeg: 45,
      probeRadius: 1.5
    });
    const parab = evaluateTripleCylindricalSpherical({
      modelId: 'thomas-ex2-paraboloid-cylinder',
      coordSystem: 'cylindrical',
      gridN: 12,
      probePhiDeg: 60,
      probeRadius: 1.5
    });
    const ai = evaluateTripleCylindricalSpherical({
      modelId: 'ai-spherical-exponential-pdf',
      coordSystem: 'spherical',
      gridN: 10,
      probePhiDeg: 90,
      probeRadius: 2
    });

    const expected = [
      `IceCreamCone10: exact=${cone.exactIntegral.toFixed(6)}, cart=${cone.cartesianSum.toFixed(6)}, cyl=${cone.cylindricalSum.toFixed(6)}, sph=${cone.sphericalSum.toFixed(6)}`,
      `ParaboloidCyl12: exact=${parab.exactIntegral.toFixed(6)}, cyl=${parab.cylindricalSum.toFixed(6)}, err=${parab.cylindricalAbsError.toFixed(6)}`,
      `AISphericalPDF10: exact=${ai.exactIntegral.toFixed(6)}, cart=${ai.cartesianSum.toFixed(6)}, sph=${ai.sphericalSum.toFixed(6)}, err=${ai.sphericalAbsError.toFixed(6)}`
    ].join('\n');

    expect(TRIPLE_COORD_GOLDEN_OUTPUT).toBe(expected);
  });
});
