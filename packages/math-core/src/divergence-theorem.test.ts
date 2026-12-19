import {describe, expect, it} from 'vitest';
import {
  evaluateDivergenceTheorem,
  getDivModels
} from './divergence-theorem';

describe('VCA-008 · Thomas §16.8 The Divergence Theorem', () => {
  it('exposes 4 canonical Divergence Theorem models', () => {
    expect(getDivModels()).toHaveLength(4);
  });

  it('verifies cubic box outward flux equals volume divergence exactly (3*a^4)', () => {
    const res = evaluateDivergenceTheorem({
      modelId: 'thomas-ex1-box-expansion',
      scaleA: 1,
      gridN: 10,
      fieldSign: 'source',
      probeFrac: 0.5
    });

    expect(res.exactValue).toBeCloseTo(3, 10);
    expect(res.surfaceAbsError).toBeLessThan(1e-9);
    expect(res.volumeAbsError).toBeLessThan(1e-9);
    expect(res.gaussGap).toBeLessThan(1e-9);
  });

  it('verifies sphere cubic flux equals volume divergence (12*pi*a^5/5) and flips sign under sink mode', () => {
    const src = evaluateDivergenceTheorem({
      modelId: 'thomas-ex2-sphere-cubic',
      scaleA: 1,
      gridN: 10,
      fieldSign: 'source',
      probeFrac: 0.5
    });
    const sink = evaluateDivergenceTheorem({
      modelId: 'thomas-ex2-sphere-cubic',
      scaleA: 1,
      gridN: 10,
      fieldSign: 'sink',
      probeFrac: 0.5
    });

    expect(src.exactValue).toBeCloseTo((12 * Math.PI) / 5, 10);
    expect(src.surfaceAbsError).toBeLessThan(0.08);
    expect(src.volumeAbsError).toBeLessThan(0.15);
    expect(sink.exactValue).toBeCloseTo(-src.exactValue, 10);
    expect(sink.surfaceFlux).toBeCloseTo(-src.surfaceFlux, 10);
    expect(sink.volumeDiv).toBeCloseTo(-src.volumeDiv, 10);
  });

  it('verifies closed cylinder flux (wall + top + bottom) equals volume divergence (12*pi*a^3)', () => {
    const res = evaluateDivergenceTheorem({
      modelId: 'thomas-ex3-cylinder-flux',
      scaleA: 1,
      gridN: 10,
      fieldSign: 'source',
      probeFrac: 0.5
    });

    expect(res.exactValue).toBeCloseTo(12 * Math.PI, 10);
    expect(res.surfaceAbsError).toBeLessThan(1e-9);
    expect(res.volumeAbsError).toBeLessThan(1e-9);
  });

  it('verifies AI conservation control volume flux equals divergence (16*a^5) with monotone convergence', () => {
    const res = evaluateDivergenceTheorem({
      modelId: 'ai-conservation-gauss-law',
      scaleA: 1,
      gridN: 10,
      fieldSign: 'source',
      probeFrac: 0.5
    });

    expect(res.exactValue).toBeCloseTo(16, 10);
    expect(res.surfaceAbsError).toBeLessThan(0.1);
    expect(res.volumeAbsError).toBeLessThan(0.1);
    expect(res.convergenceRows[3]!.volumeErr).toBeLessThan(
      res.convergenceRows[0]!.volumeErr
    );
  });
});
