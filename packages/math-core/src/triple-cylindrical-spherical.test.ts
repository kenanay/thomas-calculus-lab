import {describe, expect, it} from 'vitest';
import {
  evaluateTripleCylindricalSpherical,
  getTripleCoordModels
} from './triple-cylindrical-spherical';

describe('triple-cylindrical-spherical (Thomas 15.7)', () => {
  it('exposes 4 canonical 3D models and converges in their natural coordinate system', () => {
    const models = getTripleCoordModels();
    expect(models).toHaveLength(4);

    for (const model of models) {
      const res = evaluateTripleCylindricalSpherical({
        modelId: model.id,
        coordSystem: model.recommendedSystem,
        gridN: 12,
        probePhiDeg: 45,
        probeRadius: 1.5
      });
      const finest = res.comparisonRows[3]!;
      const finestErr =
        model.recommendedSystem === 'spherical'
          ? finest.sphericalErr
          : finest.cylindricalErr;
      expect(finestErr / model.exactIntegral).toBeLessThan(0.03);
    }
  });

  it('computes Ice-Cream Cone exact volume (8*pi/3)*(2-sqrt(2)) with spherical outperforming Cartesian', () => {
    const res = evaluateTripleCylindricalSpherical({
      modelId: 'thomas-ex1-ice-cream-cone',
      coordSystem: 'spherical',
      gridN: 10,
      probePhiDeg: 45,
      probeRadius: 1.5
    });

    expect(res.exactIntegral).toBeCloseTo(((8 * Math.PI) / 3) * (2 - Math.SQRT2), 10);
    expect(res.sphericalAbsError).toBeLessThan(res.cartesianAbsError);
    expect(res.sphericalAbsError).toBeLessThan(0.05);
  });

  it('computes Paraboloid Cylinder exact integral 32*pi/3 accurately in cylindrical coordinates', () => {
    const res = evaluateTripleCylindricalSpherical({
      modelId: 'thomas-ex2-paraboloid-cylinder',
      coordSystem: 'cylindrical',
      gridN: 12,
      probePhiDeg: 60,
      probeRadius: 1.5
    });

    expect(res.exactIntegral).toBeCloseTo((32 * Math.PI) / 3, 10);
    expect(res.cylindricalAbsError / res.exactIntegral).toBeLessThan(0.05);
  });

  it('computes Hemisphere radial field 8*pi and AI spherical exponential PDF 1 - 5e^-2', () => {
    const hemi = evaluateTripleCylindricalSpherical({
      modelId: 'thomas-ex3-hemisphere-radius',
      coordSystem: 'spherical',
      gridN: 10,
      probePhiDeg: 90,
      probeRadius: 2
    });
    const ai = evaluateTripleCylindricalSpherical({
      modelId: 'ai-spherical-exponential-pdf',
      coordSystem: 'spherical',
      gridN: 10,
      probePhiDeg: 90,
      probeRadius: 2
    });

    expect(hemi.exactIntegral).toBeCloseTo(8 * Math.PI, 10);
    expect(hemi.sphericalAbsError).toBeLessThan(0.3);
    // At rho = 2, phi = 90 deg: J_sph = 4 * sin(90) = 4, J_cyl = 2 * sin(90) = 2
    expect(hemi.probeSphericalJacobian).toBeCloseTo(4, 10);
    expect(hemi.probeCylindricalJacobian).toBeCloseTo(2, 10);

    expect(ai.exactIntegral).toBeCloseTo(1 - 5 * Math.exp(-2), 10);
    expect(ai.sphericalAbsError).toBeLessThan(0.005);
  });

  it('demonstrates polar-cap Jacobian shrinkage sin(phi) near phi = 5 deg vs equator phi = 90 deg', () => {
    const pole = evaluateTripleCylindricalSpherical({
      modelId: 'ai-spherical-exponential-pdf',
      coordSystem: 'spherical',
      gridN: 8,
      probePhiDeg: 5,
      probeRadius: 2
    });
    const equator = evaluateTripleCylindricalSpherical({
      modelId: 'ai-spherical-exponential-pdf',
      coordSystem: 'spherical',
      gridN: 8,
      probePhiDeg: 90,
      probeRadius: 2
    });

    expect(pole.probeSphericalJacobian).toBeLessThan(equator.probeSphericalJacobian * 0.1);
  });
});
