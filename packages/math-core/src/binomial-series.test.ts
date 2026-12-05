import { describe, expect, it } from 'vitest';
import {
  evaluateBinomialSeriesLab,
  evaluateExactBinomialTarget,
  generalizedBinomialCoefficient,
  listBinomialSeriesModels
} from './binomial-series';

describe('binomial-series math-core (Thomas 10.10)', () => {
  it('lists all 4 canonical Binomial Series and Taylor Application models', () => {
    const models = listBinomialSeriesModels();
    expect(models.map((m) => m.id)).toEqual([
      'sqrt-binomial',
      'inv-sqrt-binomial',
      'cbrt-binomial',
      'gaussian-error-integral'
    ]);
  });

  it('computes generalized binomial coefficients C(m, k) accurately for fractional and negative m', () => {
    expect(generalizedBinomialCoefficient(0.5, 0)).toBe(1);
    expect(generalizedBinomialCoefficient(0.5, 1)).toBeCloseTo(0.5, 10);
    expect(generalizedBinomialCoefficient(0.5, 2)).toBeCloseTo(-0.125, 10);
    expect(generalizedBinomialCoefficient(0.5, 3)).toBeCloseTo(0.0625, 10);
    expect(generalizedBinomialCoefficient(0.5, 4)).toBeCloseTo(-5 / 128, 10);

    expect(generalizedBinomialCoefficient(-0.5, 1)).toBeCloseTo(-0.5, 10);
    expect(generalizedBinomialCoefficient(-0.5, 2)).toBeCloseTo(3 / 8, 10);
    expect(generalizedBinomialCoefficient(-0.5, 3)).toBeCloseTo(-5 / 16, 10);
    expect(generalizedBinomialCoefficient(-0.5, 4)).toBeCloseTo(35 / 128, 10);
  });

  it('evaluates canonical sqrt(1 + x) binomial expansion at x = 0.5, n = 4', () => {
    const result = evaluateBinomialSeriesLab({
      modelId: 'sqrt-binomial',
      x: 0.5,
      orderN: 4
    });

    expect(result.insideValidityInterval).toBe(true);
    expect(result.polynomialApprox).toBeCloseTo(1.224121, 6);
    expect(result.exactValue).toBeCloseTo(1.224745, 6);
    expect(result.absoluteError).toBeCloseTo(0.000624, 6);
    expect(result.nextOmittedTermMagnitude).toBeCloseTo(0.000854, 6);
    expect(result.errorWithinNextTerm).toBe(true);
    expect(result.linearFirstOrderApprox).toBeCloseTo(1.25, 6);
  });

  it('evaluates inverse square root (1 + x)^(-1/2) binomial expansion at x = 0.5, n = 4', () => {
    const result = evaluateBinomialSeriesLab({
      modelId: 'inv-sqrt-binomial',
      x: 0.5,
      orderN: 4
    });

    expect(result.polynomialApprox).toBeCloseTo(0.821777, 6);
    expect(result.exactValue).toBeCloseTo(0.816497, 6);
    expect(result.absoluteError).toBeCloseTo(0.005281, 6);
    expect(result.nextOmittedTermMagnitude).toBeCloseTo(0.00769, 5);
    expect(result.errorWithinNextTerm).toBe(true);
    expect(result.linearFirstOrderApprox).toBeCloseTo(0.75, 6);
  });

  it('evaluates cube root (1 + x)^(1/3) binomial expansion at x = 0.5, n = 4', () => {
    const result = evaluateBinomialSeriesLab({
      modelId: 'cbrt-binomial',
      x: 0.5,
      orderN: 4
    });

    expect(result.polynomialApprox).toBeCloseTo(1.144033, 6);
    expect(result.exactValue).toBeCloseTo(1.144714, 6);
    expect(result.absoluteError).toBeCloseTo(0.000681, 6);
    expect(result.errorWithinNextTerm).toBe(true);
  });

  it('evaluates Gaussian error integral \\int_0^x e^{-t^2} dt via Taylor series at x = 0.5, n = 4', () => {
    const result = evaluateBinomialSeriesLab({
      modelId: 'gaussian-error-integral',
      x: 0.5,
      orderN: 4
    });

    expect(result.insideValidityInterval).toBe(true);
    expect(result.polynomialApprox).toBeCloseTo(0.461281, 6);
    expect(result.exactValue).toBeCloseTo(0.461281, 6);
    expect(result.absoluteError).toBeLessThan(1e-6);
    expect(result.errorWithinNextTerm).toBe(true);
  });

  it('returns null for real square root target when 1 + x < 0 outside domain', () => {
    expect(evaluateExactBinomialTarget('sqrt-binomial', -1.25)).toBeNull();
    expect(evaluateExactBinomialTarget('inv-sqrt-binomial', -1.0)).toBeNull();
  });
});

