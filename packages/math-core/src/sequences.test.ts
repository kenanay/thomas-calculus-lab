import { describe, it, expect } from 'vitest';
import {
  solveSequenceModel,
  generateSequenceVisualGeometry,
} from './sequences';

describe('Thomas 10.1 Sequences Math Engine', () => {
  it('Model 1 (Compound Euler): evaluates a_n = (1 + 1/n)^n, golden term a_20 = 2.6533, limit e = 2.7183, and threshold N(0.05) = 27', () => {
    const result = solveSequenceModel('compound-euler', 35, 0.05, 1.0);

    expect(result.model.id).toBe('compound-euler');
    expect(result.limitL).toBeCloseTo(2.7183, 4);
    expect(result.thresholdN).toBe(27);
    expect(result.monotonicity).toBe('strictly-increasing');
    expect(result.theorem6Applies).toBe(true);

    // Golden check at n = 1 and n = 20
    const term1 = result.terms[0]!;
    expect(term1.n).toBe(1);
    expect(term1.an).toBe(2.0);

    const term20 = result.terms.find((t) => t.n === 20)!;
    expect(term20.an).toBeCloseTo(2.6533, 4);
    expect(term20.errorFromLimit).toBeCloseTo(0.065, 3);
    expect(term20.withinEpsilon).toBe(false);

    const term27 = result.terms.find((t) => t.n === 27)!;
    expect(term27.an).toBeCloseTo(2.6696, 4);
    expect(term27.withinEpsilon).toBe(true);
  });

  it('Model 2 (Squeeze Damped Cosine): bounds cos(n)/n between -1/n and +1/n and converges to 0', () => {
    const result = solveSequenceModel('squeeze-damped', 35, 0.08, 1.0);

    expect(result.limitL).toBe(0);
    expect(result.monotonicity).toBe('oscillating');

    for (const pt of result.terms) {
      expect(pt.lowerEnvelope).toBeDefined();
      expect(pt.upperEnvelope).toBeDefined();
      expect(pt.an).toBeGreaterThanOrEqual(pt.lowerEnvelope! - 1e-4);
      expect(pt.an).toBeLessThanOrEqual(pt.upperEnvelope! + 1e-4);
    }
  });

  it('Model 3 (N-th Root Sequence): peaks at n = 3 (3^(1/3) = 1.4422) and converges to 1.0', () => {
    const result = solveSequenceModel('nth-root-n', 35, 0.12, 1.0);

    expect(result.limitL).toBe(1.0);
    const term2 = result.terms.find((t) => t.n === 2)!;
    const term3 = result.terms.find((t) => t.n === 3)!;
    const term4 = result.terms.find((t) => t.n === 4)!;

    expect(term3.an).toBeCloseTo(1.4422, 4);
    expect(term3.an).toBeGreaterThan(term2.an);
    expect(term3.an).toBeGreaterThan(term4.an);
  });

  it('Model 4 (Heron Recursive): converges quadratically to sqrt(2) = 1.4142 within 4 steps', () => {
    const result = solveSequenceModel('heron-recursive', 15, 0.01, 2.0);

    expect(result.limitL).toBeCloseTo(1.4142, 4);
    expect(result.thresholdN).toBeLessThanOrEqual(4);
    expect(result.aiOptimizationAnalog.rateClass).toBe('quadratic-O(log-log(1/eps))');

    const term5 = result.terms.find((t) => t.n === 5)!;
    expect(term5.an).toBeCloseTo(1.4142, 4);
    expect(term5.errorFromLimit).toBe(0);
  });

  it('Generates SVG visual geometry including epsilon corridor and squeeze envelopes', () => {
    const resEuler = solveSequenceModel('compound-euler', 35, 0.05, 1.0);
    const geoEuler = generateSequenceVisualGeometry(resEuler);

    expect(geoEuler.width).toBe(620);
    expect(geoEuler.height).toBe(320);
    expect(geoEuler.termDots).toHaveLength(35);
    expect(geoEuler.thresholdNPx).not.toBeNull();
    expect(geoEuler.lowerEnvelopePathD).toBeNull();

    const resSqueeze = solveSequenceModel('squeeze-damped', 35, 0.08, 1.0);
    const geoSqueeze = generateSequenceVisualGeometry(resSqueeze);
    expect(geoSqueeze.lowerEnvelopePathD).toContain('M');
    expect(geoSqueeze.upperEnvelopePathD).toContain('M');
  });
});

