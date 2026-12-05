import { describe, expect, it } from 'vitest';
import {
  CONCAVITY_SNIPPETS,
  getConcavitySnippet,
  f,
  fPrime,
  fDoublePrime,
  analyzeQuarticConcavity,
} from './concavity-snippets';

describe('Thomas 4.4 Concavity Polyglot Snippets', () => {
  it('tüm 4 dili (python, typescript, cpp, rust) eksiksiz sağlar', () => {
    expect(CONCAVITY_SNIPPETS).toHaveLength(4);
    const py = getConcavitySnippet('python');
    const ts = getConcavitySnippet('typescript');
    const cpp = getConcavitySnippet('cpp');
    const rs = getConcavitySnippet('rust');

    expect(py.code).toContain('analyze_quartic_concavity');
    expect(ts.code).toContain('analyzeQuarticConcavity');
    expect(cpp.code).toContain('f_double_prime');
    expect(rs.code).toContain('SecondDerivativeResult');
  });

  it('TypeScript referans uygulaması Thomas altın quartic değerlerini tam doğrular', () => {
    // f(x) = x^4 - 4x^3 + 10
    // x = 0 => y = 10, f'(0) = 0, f''(0) = 0
    expect(f(0)).toBe(10);
    expect(fPrime(0)).toBe(0);
    expect(fDoublePrime(0)).toBe(0);

    // x = 3 => y = 81 - 108 + 10 = -17, f'(3) = 0, f''(3) = 12(9) - 24(3) = 36
    expect(f(3)).toBe(-17);
    expect(fPrime(3)).toBe(0);
    expect(fDoublePrime(3)).toBe(36);

    // x = 2 => y = 16 - 32 + 10 = -6, f''(2) = 0 (inflection point)
    expect(f(2)).toBe(-6);
    expect(fDoublePrime(2)).toBe(0);

    const { criticalPoints, inflectionPoints } = analyzeQuarticConcavity();
    expect(criticalPoints).toHaveLength(2);

    // x = 0 (inconclusive in 2nd derivative test)
    expect(criticalPoints[0]!.x).toBe(0);
    expect(criticalPoints[0]!.y).toBe(10);
    expect(criticalPoints[0]!.testResult).toBe('inconclusive');

    // x = 3 (local min)
    expect(criticalPoints[1]!.x).toBe(3);
    expect(criticalPoints[1]!.y).toBe(-17);
    expect(criticalPoints[1]!.testResult).toBe('local-min');

    // Inflection points at x = 0 and x = 2
    expect(inflectionPoints).toHaveLength(2);
    expect(inflectionPoints[0]!.x).toBe(0);
    expect(inflectionPoints[0]!.y).toBe(10);
    expect(inflectionPoints[0]!.transition).toBe('up-to-down');

    expect(inflectionPoints[1]!.x).toBe(2);
    expect(inflectionPoints[1]!.y).toBe(-6);
    expect(inflectionPoints[1]!.transition).toBe('down-to-up');
  });
});
