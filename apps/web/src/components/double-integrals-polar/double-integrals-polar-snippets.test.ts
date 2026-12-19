import {describe, expect, it} from 'vitest';
import {evaluateDoubleIntegralPolar} from '@calculus/math-core';
import {
  DOUBLE_POLAR_GOLDEN_OUTPUT,
  DOUBLE_POLAR_SNIPPETS
} from './double-integrals-polar-snippets';

describe('double-integrals-polar polyglot snippets', () => {
  it('provides Kenan AY attributed snippets across Python, TypeScript, C++, and Rust', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(DOUBLE_POLAR_SNIPPETS[lang]).toContain('Kenan AY');
      expect(DOUBLE_POLAR_SNIPPETS[lang]).toContain('15.4');
    }
  });

  it('matches math-core golden outputs for DiskGaussian, CardioidArea, and AIRadialGauss', () => {
    const g = evaluateDoubleIntegralPolar({
      modelId: 'thomas-ex1-disk-gaussian',
      nr: 8,
      nTheta: 16,
      includeJacobianR: true,
      rayAngleDeg: 45
    });
    const c = evaluateDoubleIntegralPolar({
      modelId: 'thomas-ex3-cardioid-area',
      nr: 8,
      nTheta: 16,
      includeJacobianR: true,
      rayAngleDeg: 45
    });
    const a = evaluateDoubleIntegralPolar({
      modelId: 'ai-radial-gaussian-pdf',
      nr: 16,
      nTheta: 32,
      includeJacobianR: true,
      rayAngleDeg: 45
    });

    const expected = [
      `DiskGaussian: exact=${g.exactIntegral.toFixed(6)}, withR=${g.polarSumWithR.toFixed(6)}, omitR=${g.polarSumWithoutR.toFixed(6)}, err=${g.absError.toFixed(6)}`,
      `CardioidArea: exact=${c.exactIntegral.toFixed(6)}, withR=${c.polarSumWithR.toFixed(6)}, omitR=${c.polarSumWithoutR.toFixed(6)}, err=${c.absError.toFixed(6)}`,
      `AIRadialGauss: exact=${a.exactIntegral.toFixed(6)}, withR=${a.polarSumWithR.toFixed(6)}, omitR=${a.polarSumWithoutR.toFixed(6)}, err=${a.absError.toFixed(6)}`
    ].join('\n');

    expect(DOUBLE_POLAR_GOLDEN_OUTPUT).toBe(expected);
  });
});
