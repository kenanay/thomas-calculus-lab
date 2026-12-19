import {describe, expect, it} from 'vitest';
import {evaluatePathIndependence} from '@calculus/math-core';
import {
  PATH_IND_GOLDEN_OUTPUT,
  PATH_IND_SNIPPETS
} from './path-independence-potential-snippets';

describe('VCA-003 · Polyglot path-independence code twins', () => {
  it('provides all 4 language snippets with Kenan AY attribution and §16.3 reference', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(PATH_IND_SNIPPETS[lang]).toContain('Kenan AY');
      expect(PATH_IND_SNIPPETS[lang]).toContain('16.3');
    }
  });

  it('matches math-core outputs to 6 decimals against the verified golden output', () => {
    const p = evaluatePathIndependence({
      modelId: 'thomas-ex1-polynomial-potential',
      bendB: 1,
      segments: 20
    });
    const n = evaluatePathIndependence({
      modelId: 'thomas-ex3-nonconservative-curl',
      bendB: 1,
      segments: 20
    });
    const e = evaluatePathIndependence({
      modelId: 'ai-energy-landscape-potential',
      bendB: 1,
      segments: 20
    });

    const computed = [
      `PolyPotential20: exact=${p.exactPath1Work.toFixed(6)}, W1=${p.approxPath1Work.toFixed(6)}, W2=${p.approxPath2Work.toFixed(6)}, diff=${p.approxLoopDiff.toFixed(6)}`,
      `NonConservative20: W1=${n.approxPath1Work.toFixed(6)}, W2=${n.approxPath2Work.toFixed(6)}, loopDiff=${n.approxLoopDiff.toFixed(6)}`,
      `AIEnergyLandscape20: exact=${e.exactPath1Work.toFixed(6)}, W1=${e.approxPath1Work.toFixed(6)}, W2=${e.approxPath2Work.toFixed(6)}, diff=${e.approxLoopDiff.toFixed(6)}`
    ].join('\n');

    expect(computed).toBe(PATH_IND_GOLDEN_OUTPUT);
  });
});
