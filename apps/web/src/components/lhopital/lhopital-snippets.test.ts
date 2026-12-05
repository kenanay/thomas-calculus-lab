import { describe, expect, it } from 'vitest';
import {
  evaluateTwoStepLHopital,
  f,
  fDoublePrime,
  fPrime,
  g,
  gDoublePrime,
  gPrime,
  getLHopitalSnippet,
  LHOPITAL_SNIPPETS,
} from './lhopital-snippets';

describe("Thomas 4.5 L'Hôpital Polyglot Snippets", () => {
  it('tüm 4 dili (python, typescript, cpp, rust) eksiksiz sağlar', () => {
    expect(LHOPITAL_SNIPPETS).toHaveLength(4);
    const py = getLHopitalSnippet('python');
    const ts = getLHopitalSnippet('typescript');
    const cpp = getLHopitalSnippet('cpp');
    const rs = getLHopitalSnippet('rust');

    expect(py.code).toContain('evaluate_lhopital_two_step');
    expect(ts.code).toContain('evaluateTwoStepLHopital');
    expect(cpp.code).toContain('f_double_prime');
    expect(rs.code).toContain('evaluate_two_step_lhopital');
  });

  it('TypeScript referans uygulaması Thomas iki adımlı altın durumunu tam doğrular', () => {
    // f(x) = 1 - cos(x), g(x) = x^2 at x = 0
    expect(f(0)).toBe(0);
    expect(g(0)).toBe(0);

    // 1st derivatives at 0
    expect(fPrime(0)).toBe(0);
    expect(gPrime(0)).toBe(0);

    // 2nd derivatives at 0
    expect(fDoublePrime(0)).toBe(1);
    expect(gDoublePrime(0)).toBe(2);

    const steps = evaluateTwoStepLHopital();
    expect(steps).toHaveLength(3);

    // Step 0: 0/0
    expect(steps[0]!.order).toBe(0);
    expect(steps[0]!.isIndeterminate).toBe(true);
    expect(steps[0]!.limitValue).toBeNull();

    // Step 1: 0/0
    expect(steps[1]!.order).toBe(1);
    expect(steps[1]!.isIndeterminate).toBe(true);
    expect(steps[1]!.limitValue).toBeNull();

    // Step 2: 1/2 = 0.5
    expect(steps[2]!.order).toBe(2);
    expect(steps[2]!.isIndeterminate).toBe(false);
    expect(steps[2]!.limitValue).toBe(0.5);
  });
});
