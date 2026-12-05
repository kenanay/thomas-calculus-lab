import { describe, expect, it } from 'vitest';
import {
  calcSinh,
  calcCosh,
  calcTanh,
  calcSech,
  calcAsinh,
  calcAcosh,
  calcAtanh,
  calculateCatenaryProfile,
  calculateHyperbolicState,
  simulateTanhAiBridge,
  GOLDEN_LN2
} from './hyperbolic-functions';

describe('Thomas 7.3 Hyperbolic Functions (Math Core)', () => {
  it('Golden Case: t = ln(2) matches exact analytical values (1.25, 0.75, 0.60)', () => {
    const coshVal = calcCosh(GOLDEN_LN2);
    const sinhVal = calcSinh(GOLDEN_LN2);
    const tanhVal = calcTanh(GOLDEN_LN2);
    const sechVal = calcSech(GOLDEN_LN2);

    expect(coshVal).toBeCloseTo(1.25, 6);
    expect(sinhVal).toBeCloseTo(0.75, 6);
    expect(tanhVal).toBeCloseTo(0.60, 6);
    expect(sechVal).toBeCloseTo(0.80, 6);

    // Fundamental identity: cosh^2 - sinh^2 = 1
    const identity = coshVal * coshVal - sinhVal * sinhVal;
    expect(identity).toBeCloseTo(1.0, 10);
  });

  it('Fundamental Hyperbolic Identities hold across wide domain', () => {
    const testPoints = [-3.0, -1.5, -0.5, 0, 0.5, 1.5, 3.0];

    for (const t of testPoints) {
      const c = calcCosh(t);
      const s = calcSinh(t);
      const th = calcTanh(t);
      const sch = calcSech(t);

      // cosh^2 - sinh^2 = 1
      expect(c * c - s * s).toBeCloseTo(1.0, 10);

      // 1 - tanh^2 = sech^2
      expect(1.0 - th * th).toBeCloseTo(sch * sch, 10);

      // cosh(2t) = cosh^2(t) + sinh^2(t)
      expect(calcCosh(2 * t)).toBeCloseTo(c * c + s * s, 8);

      // sinh(2t) = 2 sinh(t) cosh(t)
      expect(calcSinh(2 * t)).toBeCloseTo(2 * s * c, 8);
    }
  });

  it('Inverse hyperbolic functions reproduce exact log values', () => {
    // sinh^-1(0.75) = ln(2)
    expect(calcAsinh(0.75)).toBeCloseTo(GOLDEN_LN2, 7);

    // cosh^-1(1.25) = ln(2)
    expect(calcAcosh(1.25)).toBeCloseTo(GOLDEN_LN2, 7);

    // tanh^-1(0.60) = ln(2)
    expect(calcAtanh(0.60)).toBeCloseTo(GOLDEN_LN2, 7);

    // Singularities and invalid domains
    expect(Number.isNaN(calcAcosh(0.8))).toBe(true);
    expect(Number.isNaN(calcAtanh(1.0))).toBe(true);
    expect(Number.isNaN(calcAtanh(1.5))).toBe(true);
  });

  it('Catenary hanging cable model calculates sag and arc length accurately', () => {
    const a = 10;
    const L = 15; // half-span
    const catenary = calculateCatenaryProfile(a, L, 40);

    expect(catenary.lowestPointY).toBe(10);
    // Highest point y(15) = 10 * cosh(1.5) ~ 23.524096
    const expectedHighest = 10 * Math.cosh(1.5);
    expect(catenary.highestPointY).toBeCloseTo(expectedHighest, 5);

    // Sag = y(15) - y(0)
    expect(catenary.sag).toBeCloseTo(expectedHighest - 10, 5);

    // Arc length = 2 * a * sinh(L/a) = 20 * sinh(1.5) ~ 42.586196
    const expectedArc = 20 * Math.sinh(1.5);
    expect(catenary.totalArcLength).toBeCloseTo(expectedArc, 5);
    expect(catenary.points.length).toBe(41);
  });

  it('calculateHyperbolicState produces valid curve points and minimal identity error', () => {
    const state = calculateHyperbolicState('hyp-unit-hyperbola', GOLDEN_LN2, 1, 50);

    expect(state.coshAtProbe).toBeCloseTo(1.25, 6);
    expect(state.sinhAtProbe).toBeCloseTo(0.75, 6);
    expect(state.tanhAtProbe).toBeCloseTo(0.60, 6);
    expect(state.identityError).toBeLessThan(1e-12);
    expect(state.curvePoints.length).toBe(51);
  });

  it('AI Bridge: Tanh vs Sigmoid and vanishing gradient saturation dynamics', () => {
    const bridge = simulateTanhAiBridge(-4, 4, 40);

    expect(bridge.maxTanhDeriv).toBe(1.0);
    expect(bridge.maxSigmoidDeriv).toBe(0.25);

    // Zero point check
    const midPt = bridge.points.find((p) => Math.abs(p.z) < 1e-4);
    expect(midPt).toBeDefined();
    if (midPt) {
      expect(midPt.tanhVal).toBeCloseTo(0.0, 5);
      expect(midPt.tanhDeriv).toBeCloseTo(1.0, 5);
      expect(midPt.sigmoidVal).toBeCloseTo(0.5, 5);
      expect(midPt.sigmoidDeriv).toBeCloseTo(0.25, 5);
    }

    // Saturation check: for z = 3, tanh' is very small (< 0.01)
    const satPt = bridge.points.find((p) => Math.abs(p.z - 3.0) < 0.25);
    expect(satPt).toBeDefined();
    if (satPt) {
      expect(satPt.tanhDeriv).toBeLessThan(0.05); // Vanishing gradient zone
    }
  });
});
