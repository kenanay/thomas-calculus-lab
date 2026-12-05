import { describe, it, expect } from 'vitest';
import {
  evaluateGrowthFunctions,
  calculateGrowthState,
  generateGrowthPoints,
  simulateAttentionScaling
} from './growth-rates';

describe('growth-rates (Thomas 7.4 Relative Rates of Growth)', () => {
  it('Model 1: verifies exponential dominance eˣ vs x³', () => {
    const { fVal, gVal } = evaluateGrowthFunctions('exponential-vs-poly', 10, 3);
    expect(fVal).toBeCloseTo(Math.exp(10), 2);
    expect(gVal).toBe(1000);

    const ratio = fVal / gVal;
    expect(ratio).toBeCloseTo(22.0265, 3);

    const state = calculateGrowthState('exponential-vs-poly', 10, 3);
    expect(state.classification).toBe('f-faster');
    expect(state.bigOSymbol).toBe('x^3 = o(e^x)');
    expect(state.lHopitalExplanationTr).toContain("L'Hôpital Kuralı");
  });

  it('Model 2: verifies logarithmic slowness ln x vs √x', () => {
    const { fVal, gVal } = evaluateGrowthFunctions('log-vs-root', 100, 0.5);
    expect(fVal).toBeCloseTo(Math.log(100), 4); // ~4.60517
    expect(gVal).toBe(10); // sqrt(100) = 10

    const ratio = fVal / gVal;
    expect(ratio).toBeCloseTo(0.4605, 3);

    const state = calculateGrowthState('log-vs-root', 100, 0.5);
    expect(state.classification).toBe('g-faster');
    expect(state.bigOSymbol).toBe('\\ln(x) = o(x^{0.5})');
  });

  it('Model 3: verifies same rate of growth √(x² + 5) vs x', () => {
    const { fVal, gVal } = evaluateGrowthFunctions('same-rate-linear', 50, 5);
    expect(fVal).toBeCloseTo(Math.sqrt(2505), 4); // ~50.049975
    expect(gVal).toBe(50);

    const ratio = fVal / gVal;
    expect(ratio).toBeCloseTo(1.000999, 4);

    const state = calculateGrowthState('same-rate-linear', 50, 5);
    expect(state.classification).toBe('same-rate');
    expect(state.bigOSymbol).toContain('\\sim x');
  });

  it('Model 4: verifies AI Transformer attention scaling O(N²) vs O(N)', () => {
    const { fVal, gVal } = evaluateGrowthFunctions('ai-attention-scaling', 2048, 64);
    expect(fVal).toBe(2048 * 2048); // 4,194,304
    expect(gVal).toBe(2048);

    const ratio = fVal / gVal;
    expect(ratio).toBe(2048);

    const state = calculateGrowthState('ai-attention-scaling', 2048, 64);
    expect(state.classification).toBe('f-faster');
    expect(state.bigOSymbol).toBe('O(N) = o(N^2)');
  });

  it('generates consistent growth points along the domain interval', () => {
    const points = generateGrowthPoints('exponential-vs-poly', 1, 10, 20, 3);
    expect(points.length).toBe(21);
    expect(points[0]!.x).toBe(1);
    expect(points[20]!.x).toBe(10);

    // Verify monotonically increasing ratio for e^x / x^3 for x >= 3
    const ratioAt4 = points.find((p) => Math.abs(p.x - 4) < 0.5)?.ratio ?? 0;
    const ratioAt10 = points[20]!.ratio;
    expect(ratioAt10).toBeGreaterThan(ratioAt4);
  });

  it('simulates transformer attention scaling across sequence lengths', () => {
    const seqs = [512, 1024, 2048];
    const steps = simulateAttentionScaling(seqs, 64);

    expect(steps.length).toBe(3);
    expect(steps[0]!.standardAttentionFlops).toBe(2 * 512 * 512 * 64);
    expect(steps[1]!.standardAttentionFlops).toBe(2 * 1024 * 1024 * 64);
    expect(steps[2]!.memoryRatio).toBe(2048 / 64); // 32
  });
});
