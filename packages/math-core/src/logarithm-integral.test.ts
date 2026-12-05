import { describe, expect, it } from 'vitest';
import {
  calculateLogarithmState,
  computeLogConvergenceTable,
  computeNewtonEulerSteps,
  generateLogarithmStrips,
  simulateLogAiBridge,
  verifyLogProperties,
  EULER_E,
  LN_2
} from './logarithm-integral';

describe('Thomas 7.1 The Logarithm Defined as an Integral (Math Core)', () => {
  it('Model 1 Golden Case: ln(2) integral on [1, 2] matches 0.69314718', () => {
    const state = calculateLogarithmState('log-integral-ln2', 2.0);

    expect(state.x).toBe(2.0);
    expect(state.lowerBound).toBe(1.0);
    expect(state.isReversed).toBe(false);
    expect(state.exactValue).toBeCloseTo(LN_2, 8);
    expect(state.exactValue).toBeCloseTo(0.69314718, 6);

    // Integrand and derivative at x=2
    expect(state.integrandAtX).toBeCloseTo(0.5, 8);
    expect(state.derivativeAtX).toBeCloseTo(0.5, 8);

    // Simpson integration accuracy
    expect(state.simpsonValue).toBeCloseTo(LN_2, 6);
    expect(state.simpsonError).toBeLessThan(1e-5);
  });

  it('Model 2: Euler e definition satisfies ln(e) = 1.0 and Newton-Raphson converges', () => {
    const state = calculateLogarithmState('log-integral-euler-e', EULER_E);

    expect(state.exactValue).toBeCloseTo(1.0, 10);
    expect(state.integrandAtX).toBeCloseTo(1 / EULER_E, 8);
    expect(state.derivativeAtX).toBeCloseTo(1 / EULER_E, 8);

    // Newton-Raphson steps for e
    const steps = computeNewtonEulerSteps(2.0, 5);
    expect(steps.length).toBeGreaterThanOrEqual(4);
    const lastStep = steps[steps.length - 1]!;
    expect(lastStep.estimate).toBeCloseTo(EULER_E, 10);
    expect(lastStep.error).toBeLessThan(1e-10);
  });

  it('Model 3: Fractional argument x = 0.5 yields negative signed area -ln(2)', () => {
    const state = calculateLogarithmState('log-integral-fractional', 0.5);

    expect(state.isReversed).toBe(true);
    expect(state.exactValue).toBeCloseTo(-LN_2, 8);
    expect(state.exactValue).toBeCloseTo(-0.69314718, 6);
    expect(state.integrandAtX).toBe(2.0);
    expect(state.derivativeAtX).toBe(2.0);

    // Simpson integration correctly carries negative sign
    expect(state.simpsonValue).toBeCloseTo(-LN_2, 5);
  });

  it('Model 4: Composite chain rule d/dx ln(x^2 + 1) = 2x / (x^2 + 1)', () => {
    const state = calculateLogarithmState('log-integral-composite', 3.0);

    // At x = 3: f'(3) = 6 / 10 = 0.6
    expect(state.derivativeAtX).toBeCloseTo(0.6, 8);
    // Integral from 1 to 3 of 2t/(t^2 + 1) is ln(10) - ln(2) = ln(5) ~ 1.6094379
    const expected = Math.log(5);
    expect(state.exactValue).toBeCloseTo(expected, 7);
    expect(state.simpsonValue).toBeCloseTo(expected, 5);
  });

  it('Riemann strips and convergence table decrease error as N increases', () => {
    const strips = generateLogarithmStrips((t) => 1 / t, 2.0, 16, 'midpoint');
    expect(strips.length).toBe(16);
    expect(strips[0]!.tStart).toBeCloseTo(1.0, 6);
    expect(strips[strips.length - 1]!.tEnd).toBeCloseTo(2.0, 6);

    const table = computeLogConvergenceTable((t) => 1 / t, Math.log, 2.0);
    expect(table.length).toBe(6); // 2, 4, 8, 16, 32, 64
    const row2 = table[0]!;
    const row64 = table[table.length - 1]!;

    expect(row64.simpsonError).toBeLessThan(row2.simpsonError);
    expect(row64.simpsonError).toBeLessThan(1e-7);
  });

  it('Calculus-proved algebraic properties hold within machine precision', () => {
    const props = verifyLogProperties(2, 3, 2.5);

    expect(props.productDiff).toBeLessThan(1e-14);
    expect(props.quotientDiff).toBeLessThan(1e-14);
    expect(props.reciprocalDiff).toBeLessThan(1e-14);
    expect(props.powerDiff).toBeLessThan(1e-14);
  });

  it('AI Bridge: Log-Likelihood prevents underflow and Log-Sum-Exp avoids overflow', () => {
    // 50 tiny probabilities where naive product underflows to 0.0 in double precision
    const tinyProbs = new Array(50).fill(1e-7);
    const extremeLogits = [1000.5, 1002.3, 998.1, 1004.8, 1001.2];

    const result = simulateLogAiBridge(tinyProbs, extremeLogits);

    // Naive product should underflow to 0
    expect(result.naiveProduct).toBe(0);
    expect(result.isUnderflow).toBe(true);

    // Log-likelihood is finite and stable
    expect(Number.isFinite(result.logLikelihood)).toBe(true);
    expect(result.logLikelihood).toBeCloseTo(50 * Math.log(1e-7), 4);
    expect(result.crossEntropyLoss).toBeGreaterThan(0);

    // Naive exp sum overflows to Infinity
    expect(result.naiveExpSum).toBe(Infinity);
    expect(result.isOverflow).toBe(true);

    // Stabilized LSE is finite and accurate
    expect(Number.isFinite(result.stabilizedLogSumExp)).toBe(true);
    expect(result.stabilizedLogSumExp).toBeGreaterThan(1004.8);

    // Softmax probabilities sum to 1.0
    const sumProb = result.normalizedProbabilities.reduce((acc, p) => acc + p, 0);
    expect(sumProb).toBeCloseTo(1.0, 6);
  });
});
