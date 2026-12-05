import { describe, expect, it } from 'vitest';
import {
  boxVolume,
  boxVolumeDoublePrime,
  boxVolumePrime,
  OPTIMIZATION_CODE_SNIPPETS,
  solveBoxOptimization,
} from './optimization-snippets';

describe('Applied Optimization Polyglot Snippets', () => {
  it('tüm 4 dilde kod snippetları eksiksiz ve geçerlidir', () => {
    const langs = ['python', 'typescript', 'cpp', 'rust'] as const;
    for (const lang of langs) {
      const snip = OPTIMIZATION_CODE_SNIPPETS[lang];
      expect(snip).toBeDefined();
      expect(snip.code).toContain('24.0');
      expect(snip.code.toLowerCase()).toContain('volume');
      expect(snip.title.tr).toBeDefined();
      expect(snip.title.en).toBeDefined();
    }
  });

  it('TypeScript referans çözümü Thomas 4.6 altın durumunu (L=24 => x=4, V=1024) tam sağlar', () => {
    const res = solveBoxOptimization(24.0);
    expect(res.sheetLength).toBe(24.0);
    expect(res.optimalCutX).toBe(4.0);
    expect(res.baseLength).toBe(16.0);
    expect(res.maxVolume).toBe(1024.0);
    expect(res.secondDerivative).toBe(-96.0);
    expect(res.isMaximum).toBe(true);

    expect(boxVolume(4.0, 24.0)).toBe(1024.0);
    expect(boxVolumePrime(4.0, 24.0)).toBe(0.0);
    expect(boxVolumeDoublePrime(4.0, 24.0)).toBe(-96.0);
  });
});
