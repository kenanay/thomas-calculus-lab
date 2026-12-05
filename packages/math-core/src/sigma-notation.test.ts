import { describe, expect, it } from 'vitest';
import {
  RIEMANN_LIMIT_MODELS,
  SIGMA_SERIES_MODELS,
  calculateRiemannLimit,
  calculateSigmaSeries,
  evaluateClosedFormSum,
  evaluateRationalRiemannSum,
  evaluateSigmaTerm,
  getRiemannAsymptoticCoefficients,
  getRiemannLimitMeta,
  getSigmaSeriesMeta,
  simulateKahanSummation,
} from './sigma-notation';

describe('Sigma Notation & Limits of Finite Sums (Thomas 13e §5.2)', () => {
  describe('Metadata and Models', () => {
    it('defines 4 canonical Sigma series models', () => {
      expect(SIGMA_SERIES_MODELS).toHaveLength(4);
      const ids = SIGMA_SERIES_MODELS.map((m) => m.id);
      expect(ids).toContain('linear-integers');
      expect(ids).toContain('sum-of-squares');
      expect(ids).toContain('sum-of-cubes');
      expect(ids).toContain('linear-combination');
    });

    it('defines 4 canonical Riemann limit models', () => {
      expect(RIEMANN_LIMIT_MODELS).toHaveLength(4);
      const ids = RIEMANN_LIMIT_MODELS.map((m) => m.id);
      expect(ids).toContain('riemann-parabola');
      expect(ids).toContain('riemann-linear');
      expect(ids).toContain('riemann-inverted-parabola');
      expect(ids).toContain('riemann-cubic');
    });
  });

  describe('Individual Term Evaluation', () => {
    it('evaluates terms correctly for each series', () => {
      // k = 5
      expect(evaluateSigmaTerm('linear-integers', 5)).toBe(5);
      expect(evaluateSigmaTerm('sum-of-squares', 5)).toBe(25);
      expect(evaluateSigmaTerm('sum-of-cubes', 5)).toBe(125);
      // 3(25) - 2(5) + 1 = 75 - 10 + 1 = 66
      expect(evaluateSigmaTerm('linear-combination', 5)).toBe(66);
    });
  });

  describe('Closed-Form Formulas vs Iterative Sums', () => {
    it('matches Gauss sum: ∑_{k=1}^10 k = 55', () => {
      const res = calculateSigmaSeries('linear-integers', 10);
      expect(res.iteratedSum).toBe(55);
      expect(res.closedFormSum).toBe(55);
      expect(res.matchesClosedForm).toBe(true);
      expect(res.difference).toBe(0);
    });

    it('matches Sum of Squares: ∑_{k=1}^8 k² = 204', () => {
      // 8 * 9 * 17 / 6 = 204
      const res = calculateSigmaSeries('sum-of-squares', 8);
      expect(res.iteratedSum).toBe(204);
      expect(res.closedFormSum).toBe(204);
      expect(res.matchesClosedForm).toBe(true);
      expect(res.difference).toBe(0);
    });

    it('matches Sum of Cubes: ∑_{k=1}^6 k³ = 441', () => {
      // (6 * 7 / 2)^2 = 21^2 = 441
      const res = calculateSigmaSeries('sum-of-cubes', 6);
      expect(res.iteratedSum).toBe(441);
      expect(res.closedFormSum).toBe(441);
      expect(res.matchesClosedForm).toBe(true);
      expect(res.difference).toBe(0);
    });

    it('matches Linear Combination: ∑_{k=1}^5 (3k² - 2k + 1) = 140', () => {
      // 3*(55) - 2*(15) + 5 = 165 - 30 + 5 = 140
      const res = calculateSigmaSeries('linear-combination', 5);
      expect(res.iteratedSum).toBe(140);
      expect(res.closedFormSum).toBe(140);
      expect(res.matchesClosedForm).toBe(true);
      expect(res.difference).toBe(0);
    });

    it('verifies exact equivalence for n = 1..25 across all series', () => {
      for (const model of SIGMA_SERIES_MODELS) {
        for (let n = 1; n <= 25; n++) {
          const res = calculateSigmaSeries(model.id, n);
          expect(res.matchesClosedForm).toBe(true);
          expect(res.difference).toBeLessThan(1e-9);
        }
      }
    });

    it('returns 0 for non-positive n', () => {
      expect(evaluateClosedFormSum('linear-integers', 0)).toBe(0);
      expect(evaluateClosedFormSum('sum-of-squares', -5)).toBe(0);
    });
  });

  describe('Term Decomposition and Partial Sums', () => {
    it('produces correct step-by-step partial sums sequence', () => {
      const res = calculateSigmaSeries('sum-of-squares', 4);
      expect(res.terms).toHaveLength(4);

      // k = 1: val = 1, sum = 1
      expect(res.terms[0]).toEqual({ index: 1, value: 1, partialSum: 1 });
      // k = 2: val = 4, sum = 5
      expect(res.terms[1]).toEqual({ index: 2, value: 4, partialSum: 5 });
      // k = 3: val = 9, sum = 14
      expect(res.terms[2]).toEqual({ index: 3, value: 9, partialSum: 14 });
      // k = 4: val = 16, sum = 30
      expect(res.terms[3]).toEqual({ index: 4, value: 16, partialSum: 30 });
    });
  });

  describe('Riemann Limits as n -> infinity', () => {
    it('evaluates Thomas canonical parabola R_n = 1/3 + 1/(2n) + 1/(6n²)', () => {
      // n = 1 -> 1/3 + 1/2 + 1/6 = 1.0
      expect(evaluateRationalRiemannSum('riemann-parabola', 1)).toBeCloseTo(1.0);
      // n = 2 -> 1/3 + 1/4 + 1/24 = 15/24 = 0.625
      expect(evaluateRationalRiemannSum('riemann-parabola', 2)).toBeCloseTo(0.625);
      // n = 10 -> 231/600 = 0.385
      expect(evaluateRationalRiemannSum('riemann-parabola', 10)).toBeCloseTo(0.385);
      // n = 10000 -> 1/3 (diff is 1/(2*10000) = 0.00005)
      expect(evaluateRationalRiemannSum('riemann-parabola', 10000)).toBeCloseTo(1 / 3, 3);
    });

    it('evaluates Thomas inverted parabola R_n = 2/3 - 1/(2n) - 1/(6n²)', () => {
      // n = 4 matches Thomas 5.1 golden R_4 = 0.53125
      expect(evaluateRationalRiemannSum('riemann-inverted-parabola', 4)).toBeCloseTo(0.53125);
      // n = 10000 -> 2/3
      expect(evaluateRationalRiemannSum('riemann-inverted-parabola', 10000)).toBeCloseTo(2 / 3, 3);
    });

    it('evaluates linear triangle R_n = 2 + 2/n', () => {
      expect(evaluateRationalRiemannSum('riemann-linear', 2)).toBeCloseTo(3.0);
      expect(evaluateRationalRiemannSum('riemann-linear', 10000)).toBeCloseTo(2.0, 2);
    });

    it('evaluates cubic parabola R_n = 8 + 12/n + 4/n²', () => {
      expect(evaluateRationalRiemannSum('riemann-cubic', 2)).toBeCloseTo(15.0);
      expect(evaluateRationalRiemannSum('riemann-cubic', 10000)).toBeCloseTo(8.0, 2);
    });

    it('confirms asymptotic error decay across all convergence steps', () => {
      const res = calculateRiemannLimit('riemann-parabola', 10);
      expect(res.limitValue).toBeCloseTo(1 / 3);
      expect(res.exactArea).toBeCloseTo(1 / 3);

      // Verify that error decreases monotonically as n increases
      for (let i = 1; i < res.convergenceSteps.length; i++) {
        const prev = res.convergenceSteps[i - 1]!;
        const curr = res.convergenceSteps[i]!;
        expect(curr.absoluteError).toBeLessThan(prev.absoluteError);
      }
    });

    it('provides accurate asymptotic coefficients', () => {
      const coeff = getRiemannAsymptoticCoefficients('riemann-parabola');
      expect(coeff.limit).toBeCloseTo(1 / 3);
      expect(coeff.c1).toBe(0.5);
      expect(coeff.c2).toBeCloseTo(1 / 6);
    });
  });

  describe('Kahan Compensated Summation Simulation', () => {
    it('demonstrates numerical error reduction for large summations', () => {
      const sim = simulateKahanSummation(50000);
      expect(sim.count).toBe(50000);
      expect(sim.trueAnalyticalSum).toBeCloseTo(0.5);
      // Kahan error is strictly smaller or equal to naive float32 accumulation error
      expect(sim.kahanError).toBeLessThanOrEqual(sim.naiveError);
    });
  });

  describe('Error Handling', () => {
    it('throws for unknown Sigma series ID', () => {
      expect(() =>
        getSigmaSeriesMeta('unknown-series' as unknown as Parameters<typeof getSigmaSeriesMeta>[0])
      ).toThrowError();
    });

    it('throws for unknown Riemann limit model ID', () => {
      expect(() =>
        getRiemannLimitMeta('unknown-riemann' as unknown as Parameters<typeof getRiemannLimitMeta>[0])
      ).toThrowError();
    });
  });
});
