import {describe, expect, it} from 'vitest';
import {evaluateLineIntegral} from '@calculus/math-core';
import {
  LINE_INT_GOLDEN_OUTPUT,
  LINE_INT_SNIPPETS
} from './line-integrals-snippets';

describe('VCA-001 · Polyglot line-integral code twins', () => {
  it('provides all 4 language snippets with Kenan AY attribution and §16.1 reference', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(LINE_INT_SNIPPETS[lang]).toContain('Kenan AY');
      expect(LINE_INT_SNIPPETS[lang]).toContain('16.1');
    }
  });

  it('matches math-core outputs to 6 decimals against the verified golden output', () => {
    const q = evaluateLineIntegral({
      modelId: 'thomas-ex1-quarter-circle-curtain',
      segments: 20,
      speedBiasC: 0,
      probeU: 0.5
    });
    const qw = evaluateLineIntegral({
      modelId: 'thomas-ex1-quarter-circle-curtain',
      segments: 20,
      speedBiasC: 0.5,
      probeU: 0.5
    });
    const p = evaluateLineIntegral({
      modelId: 'thomas-ex2-parabolic-wire-mass',
      segments: 20,
      speedBiasC: 0,
      probeU: 0.5
    });
    const ai = evaluateLineIntegral({
      modelId: 'ai-spatial-path-cost-robot',
      segments: 20,
      speedBiasC: 0,
      probeU: 0.5
    });

    const computed = [
      `QuarterCircle20: exact=${q.exactIntegral.toFixed(6)}, withDs=${q.withDsSum.toFixed(6)}, warpedDs=${qw.withDsSum.toFixed(6)}, omitDs=${q.omitDsSum.toFixed(6)}`,
      `ParabolicWire20: exact=${p.exactIntegral.toFixed(6)}, withDs=${p.withDsSum.toFixed(6)}, omitDs=${p.omitDsSum.toFixed(6)}, err=${p.withDsAbsError.toFixed(6)}`,
      `AISpatialCost20: exact=${ai.exactIntegral.toFixed(6)}, withDs=${ai.withDsSum.toFixed(6)}, omitDs=${ai.omitDsSum.toFixed(6)}, err=${ai.withDsAbsError.toFixed(6)}`
    ].join('\n');

    expect(computed).toBe(LINE_INT_GOLDEN_OUTPUT);
  });
});
