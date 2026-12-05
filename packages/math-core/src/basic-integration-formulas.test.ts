import { describe, expect, it } from 'vitest';
import {
  BASIC_INTEGRATION_MODELS,
  calculateBasicIntegrationState,
  evaluateAntiderivative,
  evaluateDefiniteIntegral,
  evaluateIntegrand,
  generateIntegrandCurvePoints,
  getCasSymbolicRules,
  verifyFTCDerivative
} from './basic-integration-formulas';

describe('Basic Integration Formulas - Thomas 8.1 Pure Math Engine', () => {
  it('Model 1 (Standard Arctan): verifies integrand and definite integral golden case pi/4', () => {
    // f(x) = 1 / (1 + x^2), F(x) = arctan(x)
    const y0 = evaluateIntegrand('standard-arctan-form', 0, 1.0);
    const y1 = evaluateIntegrand('standard-arctan-form', 1, 1.0);
    expect(y0).toBeCloseTo(1.0, 6);
    expect(y1).toBeCloseTo(0.5, 6);

    const f0 = evaluateAntiderivative('standard-arctan-form', 0, 1.0);
    const f1 = evaluateAntiderivative('standard-arctan-form', 1, 1.0);
    expect(f0).toBeCloseTo(0, 6);
    expect(f1).toBeCloseTo(Math.PI / 4, 6);

    const res = evaluateDefiniteIntegral('standard-arctan-form', 0, 1, 1.0, 0, 100);
    expect(res.analyticalVal).toBeCloseTo(Math.PI / 4, 6); // ~0.785398
    expect(res.numericalRiemannVal).toBeCloseTo(Math.PI / 4, 4);
    expect(res.absoluteError).toBeLessThan(1e-4);
  });

  it('Model 2 (Completing the Square): verifies golden case arctan(2) - arctan(1) ≈ 0.321751', () => {
    // 1 / (x^2 + 2x + 2) = 1 / ((x+1)^2 + 1)
    const expected = Math.atan(2) - Math.atan(1); // ~0.32175055
    const res = evaluateDefiniteIntegral('completing-the-square', 0, 1, 1.0, 2.0, 100);
    expect(res.analyticalVal).toBeCloseTo(expected, 6);
    expect(res.analyticalVal).toBeCloseTo(0.321751, 5);
    expect(res.numericalRiemannVal).toBeCloseTo(expected, 4);
    expect(res.absoluteError).toBeLessThan(1e-4);
  });

  it('Model 3 (Splitting Fractions): verifies golden case 2 - sqrt(3) + pi/6 ≈ 0.791548', () => {
    // integral of (2x + 1)/sqrt(1 - x^2) on [0, 0.5]
    // F(x) = -2*sqrt(1 - x^2) + arcsin(x)
    // F(0.5) - F(0) = [-2*sqrt(0.75) + pi/6] - [-2 + 0] = 2 - sqrt(3) + pi/6
    const expected = 2 - Math.sqrt(3) + Math.PI / 6; // ~0.791548
    const res = evaluateDefiniteIntegral('splitting-fractions', 0, 0.5, 1.0, 2.0, 100);
    expect(res.analyticalVal).toBeCloseTo(expected, 6);
    expect(res.analyticalVal).toBeCloseTo(0.791548, 5);
    expect(res.numericalRiemannVal).toBeCloseTo(expected, 4);
    expect(res.absoluteError).toBeLessThan(1e-3);
  });

  it('Model 4 (Trig Conjugate Form): verifies golden case on [0, pi/2] is exactly 1.000000', () => {
    // integral of 1 / (1 + cos x) dx on [0, pi/2]
    // F(x) = tan(x/2)
    // F(pi/2) - F(0) = tan(pi/4) - tan(0) = 1 - 0 = 1
    const res = evaluateDefiniteIntegral('trig-conjugate-form', 0, Math.PI / 2, 1.0, 0, 100);
    expect(res.analyticalVal).toBeCloseTo(1.0, 6);
    expect(res.numericalRiemannVal).toBeCloseTo(1.0, 4);
    expect(res.absoluteError).toBeLessThan(1e-3);
  });

  it('verifies FTC derivative check d/dx F(x) = f(x) for all 4 models', () => {
    const models = [
      { id: 'standard-arctan-form' as const, testX: 0.7, a: 1.0, b: 0 },
      { id: 'completing-the-square' as const, testX: 0.5, a: 1.0, b: 2.0 },
      { id: 'splitting-fractions' as const, testX: 0.3, a: 1.0, b: 2.0 },
      { id: 'trig-conjugate-form' as const, testX: 1.0, a: 1.0, b: 0 }
    ];

    for (const m of models) {
      const ftc = verifyFTCDerivative(m.id, m.testX, m.a, m.b);
      expect(ftc.delta).toBeLessThan(1e-4);
      expect(ftc.numericDerivativeAtPoint).toBeCloseTo(ftc.integrandAtPoint, 3);
    }
  });

  it('generates curve points with inside interval tagging', () => {
    const pts = generateIntegrandCurvePoints(
      'standard-arctan-form',
      -1,
      2,
      30,
      1.0,
      0,
      0,
      1
    );
    expect(pts.length).toBe(31);
    expect(pts[0]!.x).toBeCloseTo(-1, 5);
    expect(pts[pts.length - 1]!.x).toBeCloseTo(2, 5);

    const inside = pts.filter((p) => p.isInsideInterval);
    expect(inside.length).toBeGreaterThan(5);
    for (const p of inside) {
      expect(p.x).toBeGreaterThanOrEqual(-1e-7);
      expect(p.x).toBeLessThanOrEqual(1 + 1e-7);
    }
  });

  it('calculates complete basic integration state with bilingual steps', () => {
    const state = calculateBasicIntegrationState(
      'completing-the-square',
      1.0,
      2.0,
      0.0,
      1.0,
      40
    );

    expect(state.modelId).toBe('completing-the-square');
    expect(state.definiteResult.analyticalVal).toBeCloseTo(0.321751, 5);
    expect(state.ftcCheck.delta).toBeLessThan(1e-4);
    expect(state.points.length).toBe(41);
    expect(state.stepByStepStepsTr.length).toBe(4);
    expect(state.stepByStepStepsEn.length).toBe(4);
    expect(state.stepByStepStepsTr[0]).toContain('Kuadratik');
    expect(state.stepByStepStepsEn[0]).toContain('quadratic');
  });

  it('provides CAS AST symbolic rules with FTC verification metadata', () => {
    const rules = getCasSymbolicRules();
    expect(rules.length).toBe(3);
    for (const r of rules) {
      expect(r.verifiedByFTC).toBe(true);
      expect(r.patternNameTr).toBeDefined();
      expect(r.patternNameEn).toBeDefined();
      expect(r.transformationRule).toBeDefined();
    }
  });

  it('exports valid metadata for all models in BASIC_INTEGRATION_MODELS', () => {
    const keys = Object.keys(BASIC_INTEGRATION_MODELS);
    expect(keys).toHaveLength(4);
    for (const key of keys) {
      const meta = BASIC_INTEGRATION_MODELS[key as keyof typeof BASIC_INTEGRATION_MODELS];
      expect(meta.nameTr).toBeTruthy();
      expect(meta.nameEn).toBeTruthy();
      expect(meta.integrandLatex).toBeTruthy();
      expect(meta.antiderivativeLatex).toBeTruthy();
    }
  });
});
