import {describe, expect, it} from 'vitest';
import {evaluateVectorFieldWorkFlux} from '@calculus/math-core';
import {
  VEC_FIELD_GOLDEN_OUTPUT,
  VEC_FIELD_SNIPPETS
} from './vector-fields-work-flux-snippets';

const cleanZero = (v: number) => (Math.abs(v) < 1e-12 ? 0 : v);

describe('VCA-002 · Polyglot vector-field work & flux code twins', () => {
  it('provides all 4 language snippets with Kenan AY attribution and §16.2 reference', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(VEC_FIELD_SNIPPETS[lang]).toContain('Kenan AY');
      expect(VEC_FIELD_SNIPPETS[lang]).toContain('16.2');
    }
  });

  it('matches math-core outputs to 6 decimals against the verified golden output', () => {
    const v = evaluateVectorFieldWorkFlux({
      modelId: 'thomas-ex1-vortex-circulation',
      scaleR: 1,
      orientation: 'forward',
      segments: 20,
      probeU: 0.25
    });
    const m = evaluateVectorFieldWorkFlux({
      modelId: 'thomas-ex3-mixed-work-flux',
      scaleR: 1,
      orientation: 'forward',
      segments: 20,
      probeU: 0.25
    });
    const o = evaluateVectorFieldWorkFlux({
      modelId: 'ai-vector-field-open-work',
      scaleR: 1,
      orientation: 'forward',
      segments: 20,
      probeU: 0.5
    });

    const computed = [
      `VortexCircle20: circ=${cleanZero(v.approxWork).toFixed(6)}, flux=${cleanZero(v.approxFlux).toFixed(6)}`,
      `MixedSpiral20: circ=${cleanZero(m.approxWork).toFixed(6)}, flux=${cleanZero(m.approxFlux).toFixed(6)}`,
      `AIOpenParabola20: exactW=${o.exactWork.toFixed(6)}, work=${o.approxWork.toFixed(6)}, exactF=${o.exactFlux.toFixed(6)}, flux=${o.approxFlux.toFixed(6)}`
    ].join('\n');

    expect(computed).toBe(VEC_FIELD_GOLDEN_OUTPUT);
  });
});
