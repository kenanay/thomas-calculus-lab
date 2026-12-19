import { describe, expect, it } from 'vitest';
import { evaluateMultivariableExtrema } from '@calculus/math-core';
import {
  MULTIVARIABLE_EXTREMA_GOLDEN_OUTPUT,
  MULTIVARIABLE_EXTREMA_SNIPPETS
} from './multivariable-extrema-snippets';

describe('multivariable-extrema polyglot snippets', () => {
  it('provides Kenan AY attributed snippets in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      const code = MULTIVARIABLE_EXTREMA_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('Cubic(1,1)');
      expect(code).toContain('DoubleWell(0,0)');
    }
  });

  it('matches math-core golden output for all 3 critical point showcases', () => {
    const cMin = evaluateMultivariableExtrema({
      modelId: 'thomas-cubic-min-and-saddle',
      x: 1.0,
      y: 1.0
    });
    const cSad = evaluateMultivariableExtrema({
      modelId: 'thomas-cubic-min-and-saddle',
      x: 0.0,
      y: 0.0
    });
    const dwSad = evaluateMultivariableExtrema({
      modelId: 'ai-double-well-saddle',
      x: 0.0,
      y: 0.0
    });

    const tag = (c: string) =>
      c === 'local-min'
        ? 'LOCAL_MIN'
        : c === 'local-max'
          ? 'LOCAL_MAX'
          : c === 'saddle'
            ? 'SADDLE'
            : 'INCONCLUSIVE';

    const expected = [
      `Cubic(1,1): z=${cMin.z.toFixed(6)}, D=${cMin.discriminantD.toFixed(6)}, lmax=${cMin.lambdaMax.toFixed(6)}, lmin=${cMin.lambdaMin.toFixed(6)}, class=${tag(cMin.classification)}`,
      `Cubic(0,0): z=${cSad.z.toFixed(6)}, D=${cSad.discriminantD.toFixed(6)}, lmax=${cSad.lambdaMax.toFixed(6)}, lmin=${cSad.lambdaMin.toFixed(6)}, class=${tag(cSad.classification)}`,
      `DoubleWell(0,0): z=${dwSad.z.toFixed(6)}, D=${dwSad.discriminantD.toFixed(6)}, lmax=${dwSad.lambdaMax.toFixed(6)}, lmin=${dwSad.lambdaMin.toFixed(6)}, class=${tag(dwSad.classification)}`
    ].join('\n');

    expect(MULTIVARIABLE_EXTREMA_GOLDEN_OUTPUT).toBe(expected);
  });
});
