import { describe, expect, it } from 'vitest';
import { evaluateTaylor2D } from '@calculus/math-core';
import {
  TAYLOR_2D_GOLDEN_OUTPUT,
  TAYLOR_2D_SNIPPETS
} from './taylor-two-variables-snippets';

describe('taylor-two-variables polyglot snippets', () => {
  it('provides Kenan AY attributed snippets in all 4 languages', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      const code = TAYLOR_2D_SNIPPETS[lang];
      expect(code).toContain('Kenan AY');
      expect(code).toContain('ExpCos');
      expect(code).toContain('LogisticNewton');
    }
  });

  it('matches math-core golden output for ExpCos and LogisticNewton', () => {
    const e1 = evaluateTaylor2D({
      modelId: 'thomas-ex1-exp-cos',
      x0: 0,
      y0: 0,
      h: 0.4,
      k: 0.2
    });
    const l2 = evaluateTaylor2D({
      modelId: 'ai-logistic-hessian-bowl',
      x0: 0.5,
      y0: 0.5,
      h: -0.4,
      k: -0.3
    });

    const [nx, ny] = l2.newtonStep!;
    const expected = [
      `ExpCos: T1=${e1.t1Val.toFixed(6)}, T2=${e1.t2Val.toFixed(6)}, true=${e1.trueVal.toFixed(6)}, |E1|=${e1.absErr1.toFixed(6)}, |E2|=${e1.absErr2.toFixed(6)}`,
      `LogisticNewton: T1=${l2.t1Val.toFixed(6)}, T2=${l2.t2Val.toFixed(6)}, true=${l2.trueVal.toFixed(6)}, |E2|=${l2.absErr2.toFixed(6)}, newton=(${nx.toFixed(6)}, ${ny.toFixed(6)})`
    ].join('\n');

    expect(TAYLOR_2D_GOLDEN_OUTPUT).toBe(expected);
  });
});
