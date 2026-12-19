import {describe, expect, it} from 'vitest';
import {evaluateMultipleIntegralSubstitution} from '@calculus/math-core';
import {
  MULTI_SUB_GOLDEN_OUTPUT,
  MULTI_SUB_SNIPPETS
} from './multiple-integral-substitutions-snippets';

describe('MLI-008 · Polyglot Jacobian substitution code twins', () => {
  it('provides all 4 language snippets with Kenan AY attribution and §15.8 reference', () => {
    for (const lang of ['python', 'typescript', 'cpp', 'rust'] as const) {
      expect(MULTI_SUB_SNIPPETS[lang]).toContain('Kenan AY');
      expect(MULTI_SUB_SNIPPETS[lang]).toContain('15.8');
    }
  });

  it('matches math-core outputs to 6 decimals against the verified golden output', () => {
    const p = evaluateMultipleIntegralSubstitution({
      modelId: 'thomas-ex1-linear-parallelogram',
      warpK: 1,
      gridN: 10,
      probeUFrac: 0.5,
      probeVFrac: 0.5
    });
    const w = evaluateMultipleIntegralSubstitution({
      modelId: 'thomas-ex2-parabolic-warp',
      warpK: 1,
      gridN: 10,
      probeUFrac: 0.5,
      probeVFrac: 0.5
    });
    const ai = evaluateMultipleIntegralSubstitution({
      modelId: 'ai-normalizing-flow-change-of-variables',
      warpK: 1,
      gridN: 10,
      probeUFrac: 0.5,
      probeVFrac: 0.5
    });

    const computed = [
      `LinearParallelogram10: exact=${p.exactIntegral.toFixed(6)}, withJ=${p.withJacobianSum.toFixed(6)}, omitJ=${p.omitJacobianSum.toFixed(6)}`,
      `ParabolicWarp10: exact=${w.exactIntegral.toFixed(6)}, withJ=${w.withJacobianSum.toFixed(6)}, omitJ=${w.omitJacobianSum.toFixed(6)}, err=${w.withJacobianAbsError.toFixed(6)}`,
      `AIRealNVPFlow10: exact=${ai.exactIntegral.toFixed(6)}, withJ=${ai.withJacobianSum.toFixed(6)}, omitJ=${ai.omitJacobianSum.toFixed(6)}, err=${ai.withJacobianAbsError.toFixed(6)}`
    ].join('\n');

    expect(computed).toBe(MULTI_SUB_GOLDEN_OUTPUT);
  });
});
