import { describe, expect, it } from 'vitest';
import { evaluateSpaceCoordinateLab } from '@calculus/math-core';
import {
  SPACE_COORDINATES_EXPECTED_OUTPUT,
  SPACE_COORDINATES_SNIPPETS
} from './space-coordinates-snippets';

describe('space-coordinates polyglot snippets (Thomas 12.1)', () => {
  it('includes Kenan AY developer attribution across all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(SPACE_COORDINATES_SNIPPETS[lang]).toContain('Kenan AY');
      expect(SPACE_COORDINATES_SNIPPETS[lang]).toContain('12.1');
    }
  });

  it('matches math-core golden output for SpaceDistance and SphereSlice at z = 2.00', () => {
    const box = evaluateSpaceCoordinateLab({
      modelId: 'space-distance-box',
      z: 2.0
    });
    const sph = evaluateSpaceCoordinateLab({
      modelId: 'completed-square-sphere',
      z: 2.0
    });

    const line1 = `SpaceDistance (z=2.00): |P1P2|=${box.distance3D.toFixed(6)}, d_xy=${box.planarDistanceXY.toFixed(6)}, d_zAxis=${box.zAxisDistance.toFixed(6)}, mid=(${box.midpoint.x.toFixed(6)}, ${box.midpoint.y.toFixed(6)}, ${box.midpoint.z.toFixed(6)})`;
    const line2 = `SphereSlice (z=2.00): |CQ|=${sph.distance3D.toFixed(6)}, r_slice=${sph.sliceRadius.toFixed(6)}, a=${sph.sphereRadiusA.toFixed(6)}`;

    expect(`${line1}\n${line2}`).toBe(SPACE_COORDINATES_EXPECTED_OUTPUT);
  });
});
