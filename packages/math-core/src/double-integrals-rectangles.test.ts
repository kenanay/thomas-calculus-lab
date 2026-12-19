import { describe, expect, it } from 'vitest';
import {
  evaluateDoubleRectIntegral,
  listDoubleRectModels
} from './double-integrals-rectangles';

describe('double-integrals-rectangles pure math engine (Thomas 15.1)', () => {
  it('lists 4 canonical double integral models over rectangles', () => {
    const models = listDoubleRectModels();
    expect(models).toHaveLength(4);
    expect(models.map((m) => m.id)).toEqual([
      'thomas-ex1-paraboloid-volume',
      'thomas-ex2-fubini-signed',
      'thomas-trig-product',
      'ai-2d-density-marginal'
    ]);
  });

  it('computes exact volume 48 and 4x4 midpoint sum 48.25 for Thomas §15.1 paraboloid 16 - x^2 - 2y^2', () => {
    const res = evaluateDoubleRectIntegral({
      modelId: 'thomas-ex1-paraboloid-volume',
      gridX: 4,
      gridY: 4,
      order: 'dy-dx',
      sampleRule: 'midpoint',
      sliceFraction: 0.5
    });

    expect(res.exactIntegral).toBeCloseTo(48.0, 10);
    expect(res.riemannSum).toBeCloseTo(48.25, 10);
    expect(res.absError).toBeCloseTo(0.25, 10);
    expect(res.averageValue).toBeCloseTo(12.0, 10);
    expect(res.fubiniDyDxExact).toBeCloseTo(48.0, 8);
    expect(res.fubiniDxDyExact).toBeCloseTo(48.0, 8);
    expect(res.fubiniDiff).toBeLessThan(1e-8);
    expect(res.tiles).toHaveLength(16);
  });

  it('verifies Fubini equality (4.0) on signed volume 1 - 6x^2 y regardless of order', () => {
    const dyDx = evaluateDoubleRectIntegral({
      modelId: 'thomas-ex2-fubini-signed',
      gridX: 4,
      gridY: 4,
      order: 'dy-dx',
      sampleRule: 'midpoint',
      sliceFraction: 0.5
    });
    const dxDy = evaluateDoubleRectIntegral({
      modelId: 'thomas-ex2-fubini-signed',
      gridX: 4,
      gridY: 4,
      order: 'dx-dy',
      sampleRule: 'midpoint',
      sliceFraction: 0.5
    });

    expect(dyDx.exactIntegral).toBeCloseTo(4.0, 10);
    expect(dyDx.riemannSum).toBeCloseTo(4.0, 10);
    expect(dxDy.riemannSum).toBeCloseTo(4.0, 10);
    expect(dyDx.fubiniDiff).toBeLessThan(1e-8);
  });

  it('verifies separable trig product integral 2 + pi^2/2 and O(h^2) midpoint convergence', () => {
    const res = evaluateDoubleRectIntegral({
      modelId: 'thomas-trig-product',
      gridX: 6,
      gridY: 6,
      order: 'dy-dx',
      sampleRule: 'midpoint',
      sliceFraction: 0.5
    });

    expect(res.exactIntegral).toBeCloseTo(2 + (Math.PI * Math.PI) / 2, 10);
    expect(res.fubiniDiff).toBeLessThan(1e-6);
    // Doubling grid from 4x4 to 8x8 cuts midpoint error by ~4x
    const r4 = res.convergenceRows[1]!;
    const r8 = res.convergenceRows[2]!;
    expect(r4.absError / r8.absError).toBeGreaterThan(3.8);
  });

  it('computes exact 2D probability normalization constant Z = (1 - e^-2)^2 / 2 for AI density e^(-x-2y)', () => {
    const res = evaluateDoubleRectIntegral({
      modelId: 'ai-2d-density-marginal',
      gridX: 8,
      gridY: 8,
      order: 'dy-dx',
      sampleRule: 'midpoint',
      sliceFraction: 0.5
    });

    const expectedZ = 0.5 * Math.pow(1 - Math.exp(-2), 2);
    expect(res.exactIntegral).toBeCloseTo(expectedZ, 10);
    expect(res.fubiniDyDxExact).toBeCloseTo(expectedZ, 8);
    expect(res.fubiniDxDyExact).toBeCloseTo(expectedZ, 8);
    expect(res.absError).toBeLessThan(0.005);
  });
});
