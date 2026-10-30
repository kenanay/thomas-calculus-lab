import {describe, expect, it} from 'vitest';

import {
  calculatePositionalEncoding,
  degreesToRadians,
  evaluateUnitCircle,
  generateTrigWaveSamples,
  radiansToDegrees
} from './index';

describe('trigonometry and unit circle evaluator', () => {
  it('converts between radians and degrees accurately', () => {
    expect(radiansToDegrees(Math.PI)).toBeCloseTo(180);
    expect(radiansToDegrees(Math.PI / 2)).toBeCloseTo(90);
    expect(degreesToRadians(180)).toBeCloseTo(Math.PI);
    expect(degreesToRadians(45)).toBeCloseTo(Math.PI / 4);
  });

  it('evaluates unit circle at special angles (0, pi/4, pi/2, pi)', () => {
    const at0 = evaluateUnitCircle(0);
    expect(at0.ok).toBe(true);
    if (!at0.ok) return;
    expect(at0.value.cos).toBeCloseTo(1);
    expect(at0.value.sin).toBeCloseTo(0);
    expect(at0.value.tan).toBeCloseTo(0);
    expect(at0.value.isTanDefined).toBe(true);
    expect(at0.value.quadrant).toBe(1);

    const atPi4 = evaluateUnitCircle(Math.PI / 4);
    expect(atPi4.ok).toBe(true);
    if (!atPi4.ok) return;
    expect(atPi4.value.cos).toBeCloseTo(Math.SQRT1_2);
    expect(atPi4.value.sin).toBeCloseTo(Math.SQRT1_2);
    expect(atPi4.value.tan).toBeCloseTo(1);

    const atPi2 = evaluateUnitCircle(Math.PI / 2);
    expect(atPi2.ok).toBe(true);
    if (!atPi2.ok) return;
    expect(atPi2.value.sin).toBeCloseTo(1);
    expect(atPi2.value.cos).toBeCloseTo(0);
    expect(atPi2.value.isTanDefined).toBe(false);
    expect(atPi2.value.tan).toBeNull();
  });

  it('proves Pythagorean identity cos^2(theta) + sin^2(theta) = 1 across multiple angles', () => {
    const angles = [0, 0.45, Math.PI / 3, 2.15, 3.8, 5.2, 2 * Math.PI];
    for (const theta of angles) {
      const res = evaluateUnitCircle(theta);
      expect(res.ok).toBe(true);
      if (!res.ok) return;
      expect(res.value.pythagoreanSum).toBeCloseTo(1.0, 10);
    }
  });

  it('determines the correct quadrant for normalized angles', () => {
    expect(evaluateUnitCircle(0.5).ok && evaluateUnitCircle(0.5).value?.quadrant).toBe(1);
    expect(evaluateUnitCircle(2.0).ok && evaluateUnitCircle(2.0).value?.quadrant).toBe(2);
    expect(evaluateUnitCircle(4.0).ok && evaluateUnitCircle(4.0).value?.quadrant).toBe(3);
    expect(evaluateUnitCircle(5.5).ok && evaluateUnitCircle(5.5).value?.quadrant).toBe(4);
  });

  it('generates wave samples over the specified interval', () => {
    const samples = generateTrigWaveSamples(0, 2 * Math.PI, 60);
    expect(samples.length).toBe(61);
    expect(samples[0]!.sin).toBeCloseTo(0);
    expect(samples[0]!.cos).toBeCloseTo(1);
    expect(samples[60]!.sin).toBeCloseTo(0);
    expect(samples[60]!.cos).toBeCloseTo(1);
  });

  it('computes transformer positional encoding vector with sin/cos pattern', () => {
    const pe = calculatePositionalEncoding(0, 8);
    expect(pe.pos).toBe(0);
    expect(pe.dModel).toBe(8);
    expect(pe.values.length).toBe(8);
    // At pos = 0, sin(0) = 0 for all even indices, cos(0) = 1 for all odd indices
    expect(pe.values[0]).toBe(0); // sin(0)
    expect(pe.values[1]).toBe(1); // cos(0)
    expect(pe.values[2]).toBe(0);
    expect(pe.values[3]).toBe(1);

    const pePos5 = calculatePositionalEncoding(5, 8);
    expect(pePos5.values.every((v) => Number.isFinite(v))).toBe(true);
  });
});
