import {describe, expect, it} from 'vitest';
import {
  GRAPHING_CATALOG,
  evaluateGraphingFunction,
  generateGraphSamples
} from './graphing-software';

describe('Graphing Software Math Core', () => {
  it('contains the four classic Thomas 1.4 catalog items', () => {
    expect(GRAPHING_CATALOG['cubic-roots']).toBeDefined();
    expect(GRAPHING_CATALOG['high-freq-sine']).toBeDefined();
    expect(GRAPHING_CATALOG['rational-asymptote']).toBeDefined();
    expect(GRAPHING_CATALOG['adversarial-noise']).toBeDefined();
  });

  it('evaluates cubic roots and verifies x = -7, 0, 7 are zeros', () => {
    expect(evaluateGraphingFunction('cubic-roots', 0)).toBe(0);
    expect(evaluateGraphingFunction('cubic-roots', 7)).toBe(0);
    expect(evaluateGraphingFunction('cubic-roots', -7)).toBe(0);
    expect(evaluateGraphingFunction('cubic-roots', 1)).toBe(-48);
  });

  it('handles vertical asymptote at x = 2 for rational function', () => {
    expect(evaluateGraphingFunction('rational-asymptote', 2)).toBeNull();
    expect(evaluateGraphingFunction('rational-asymptote', 3)).toBe(1);
    expect(evaluateGraphingFunction('rational-asymptote', 1)).toBe(-1);
  });

  it('detects aliasing for high-frequency sine when sample count is low', () => {
    const window = {xMin: 0, xMax: 2, yMin: -1.25, yMax: 1.25};

    const sparseRes = generateGraphSamples('high-freq-sine', window, 15);
    expect(sparseRes.ok).toBe(true);
    if (sparseRes.ok) {
      expect(sparseRes.value.isAliased).toBe(true);
    }

    const denseRes = generateGraphSamples('high-freq-sine', window, 300);
    expect(denseRes.ok).toBe(true);
    if (denseRes.ok) {
      expect(denseRes.value.isAliased).toBe(false);
    }
  });

  it('splits rational asymptote into disconnected segments in smart mode', () => {
    const window = {xMin: -2, xMax: 6, yMin: -10, yMax: 10};

    const smartRes = generateGraphSamples('rational-asymptote', window, 200, true);
    expect(smartRes.ok).toBe(true);
    if (smartRes.ok) {
      expect(smartRes.value.hasAsymptoteJump).toBe(true);
      // In smart mode, segments must be split into at least 2 branches
      expect(smartRes.value.smartSegments.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('rejects invalid windows and sample counts', () => {
    const invalidWindow = {xMin: 5, xMax: 2, yMin: 0, yMax: 10};
    const res1 = generateGraphSamples('cubic-roots', invalidWindow, 100);
    expect(res1.ok).toBe(false);

    const validWindow = {xMin: -5, xMax: 5, yMin: -10, yMax: 10};
    const res2 = generateGraphSamples('cubic-roots', validWindow, 2);
    expect(res2.ok).toBe(false);
  });
});
