import { describe, expect, it } from 'vitest';
import {
  PROJECTILE_GOLDEN_OUTPUT,
  PROJECTILE_SNIPPETS
} from './projectile-motion-snippets';

describe('projectile-motion-snippets (VVF-002)', () => {
  it('includes Kenan AY attribution and Section 13.2 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(PROJECTILE_SNIPPETS[lang]).toContain('Author: Kenan AY');
      expect(PROJECTILE_SNIPPETS[lang]).toContain(
        'Section 13.2 Integrals of Vector Functions; Projectile Motion'
      );
    }
  });

  it('exports the verified golden output for Ideal45 and Cliff30 at t=1.00', () => {
    expect(PROJECTILE_GOLDEN_OUTPUT).toContain(
      'Ideal45 (t=1.00): r=(14.142136, 0.000000, 9.242136), speed=14.793720, zMax=10.204082, tFlight=2.886150, range=40.816327'
    );
    expect(PROJECTILE_GOLDEN_OUTPUT).toContain(
      'Cliff30 (t=1.00): r=(21.650635, 0.000000, 22.600000), speed=21.818341, zMax=22.971939, tFlight=3.440724, range=74.493860'
    );
  });
});
