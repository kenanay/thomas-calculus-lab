import { describe, expect, it } from 'vitest';
import {
  MONOTONICITY_SNIPPETS,
  getMonotonicitySnippet,
  f,
  fPrime,
  analyzeCubicMonotonicity,
} from './monotonicity-snippets';

describe('Thomas 4.3 Monotonicity Polyglot Snippets', () => {
  it('tüm 4 dili (python, typescript, cpp, rust) eksiksiz sağlar', () => {
    expect(MONOTONICITY_SNIPPETS).toHaveLength(4);
    const py = getMonotonicitySnippet('python');
    const ts = getMonotonicitySnippet('typescript');
    const cpp = getMonotonicitySnippet('cpp');
    const rs = getMonotonicitySnippet('rust');

    expect(py.code).toContain('analyze_cubic_monotonicity');
    expect(ts.code).toContain('analyzeCubicMonotonicity');
    expect(cpp.code).toContain('f_prime');
    expect(rs.code).toContain('ExtremumType');
  });

  it('TypeScript referans uygulaması altın kübik değerlerini tam doğrular', () => {
    // f(x) = x^3 - 3x^2 - 9x + 5
    expect(f(-1)).toBe(10);
    expect(f(3)).toBe(-22);
    expect(fPrime(-1)).toBe(0);
    expect(fPrime(3)).toBe(0);

    const results = analyzeCubicMonotonicity();
    expect(results).toHaveLength(2);

    expect(results[0]!.x).toBe(-1);
    expect(results[0]!.y).toBe(10);
    expect(results[0]!.type).toBe('local-max');
    expect(results[0]!.leftSign).toBe('+');
    expect(results[0]!.rightSign).toBe('-');

    expect(results[1]!.x).toBe(3);
    expect(results[1]!.y).toBe(-22);
    expect(results[1]!.type).toBe('local-min');
    expect(results[1]!.leftSign).toBe('-');
    expect(results[1]!.rightSign).toBe('+');
  });
});
