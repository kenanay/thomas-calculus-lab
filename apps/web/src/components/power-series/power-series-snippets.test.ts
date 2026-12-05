import { describe, expect, it } from 'vitest';
import { simulatePowerSeries } from '@calculus/math-core';
import { POWER_SERIES_SNIPPETS } from './power-series-snippets';

describe('power-series-snippets (Polyglot Code Twins)', () => {
  it('contains Python, TypeScript, C++, and Rust snippets with Kenan AY attribution and identical golden output', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snippet = POWER_SERIES_SNIPPETS[lang];
      expect(snippet.code).toContain('Kenan AY');
      expect(snippet.expectedOutput).toContain(
        "Geom Power Series (x=0.50, N=8): P_8 = 1.9961, f(x) = 2.0000, P'_8 = 3.9219, I_8 = 0.6930"
      );
      expect(snippet.expectedOutput).toContain(
        'Log Power Series  (x=0.50, N=8): P_8 = 0.4053, f(x) = 0.4055, |f - P_8| = 0.0001'
      );
    }
  });

  it('matches math-core simulation output for the golden cases at x=0.5, N=8', () => {
    const geom = simulatePowerSeries({
      modelId: 'geom-power-series',
      xValue: 0.5,
      degreeN: 8,
    });
    expect(geom.partialSumAtN.toFixed(4)).toBe('1.9961');
    expect(geom.exactFx!.toFixed(4)).toBe('2.0000');
    expect(geom.derivativePartialSumAtN.toFixed(4)).toBe('3.9219');
    expect(geom.integralPartialSumAtN.toFixed(4)).toBe('0.6930');

    const logSeries = simulatePowerSeries({
      modelId: 'ln-endpoint-asymmetry',
      xValue: 0.5,
      degreeN: 8,
    });
    expect(logSeries.partialSumAtN.toFixed(4)).toBe('0.4053');
    expect(logSeries.exactFx!.toFixed(4)).toBe('0.4055');
    expect(logSeries.truncationErrorAtN!.toFixed(4)).toBe('0.0001');
  });
});
