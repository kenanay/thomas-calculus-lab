import { describe, expect, it } from 'vitest';
import {
  POLAR_KINEMATICS_GOLDEN_OUTPUT,
  POLAR_KINEMATICS_SNIPPETS
} from './polar-kinematics-snippets';

describe('polar-kinematics-snippets (VVF-006)', () => {
  it('includes Kenan AY attribution and Section 13.6 header in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(POLAR_KINEMATICS_SNIPPETS[lang]).toContain('Author: Kenan AY');
      expect(POLAR_KINEMATICS_SNIPPETS[lang]).toContain(
        'Section 13.6 Velocity and Acceleration in Polar Coordinates'
      );
    }
  });

  it('exports verified golden output for Archimedean and LogSpiral at t=1.00', () => {
    expect(POLAR_KINEMATICS_GOLDEN_OUTPUT).toContain(
      'Archimedean (t=1.00): speed=3.605551, a_r=-3.000000, a_theta=4.000000, |a|=5.000000, dA/dt=4.500000'
    );
    expect(POLAR_KINEMATICS_GOLDEN_OUTPUT).toContain(
      'LogSpiral (t=1.00): speed=3.686653, a_r=-2.473082, a_theta=3.297443, |a|=4.121803, dA/dt=5.436564'
    );
  });
});
