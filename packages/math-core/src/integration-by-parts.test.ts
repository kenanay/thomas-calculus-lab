import { describe, expect, it } from 'vitest';
import {
  BY_PARTS_MODELS,
  calculateByPartsState,
  evaluateByPartsAntiderivative,
  evaluateByPartsDefiniteIntegral,
  evaluateByPartsIntegrand,
  generateByPartsCurvePoints,
  getLiateRuleList,
  getTabularRows,
  verifyByPartsFTC
} from './integration-by-parts';

describe('Integration by Parts - Thomas 8.2 Pure Math Engine', () => {
  it('Model 1 (Linear Poly × Exponential): evaluates golden case int_0^1 x e^x dx = 1.000000', () => {
    // f(x) = x e^x, F(x) = (x - 1)e^x
    const y0 = evaluateByPartsIntegrand('linear-poly-exponential', 0);
    const y1 = evaluateByPartsIntegrand('linear-poly-exponential', 1);
    expect(y0).toBeCloseTo(0, 6);
    expect(y1).toBeCloseTo(Math.E, 6);

    const f0 = evaluateByPartsAntiderivative('linear-poly-exponential', 0);
    const f1 = evaluateByPartsAntiderivative('linear-poly-exponential', 1);
    expect(f0).toBeCloseTo(-1, 6);
    expect(f1).toBeCloseTo(0, 6);

    const res = evaluateByPartsDefiniteIntegral('linear-poly-exponential', 0, 1, 1.0, 100);
    expect(res.analyticalVal).toBeCloseTo(1.0, 6);
    expect(res.numericalRiemannVal).toBeCloseTo(1.0, 4);
    expect(res.absoluteError).toBeLessThan(1e-4);
  });

  it('Model 2 (Hidden Factor with Logarithm): evaluates golden case int_1^e ln x dx = 1.000000', () => {
    // f(x) = ln x, F(x) = x ln x - x
    const f1 = evaluateByPartsAntiderivative('hidden-factor-logarithm', 1);
    const fe = evaluateByPartsAntiderivative('hidden-factor-logarithm', Math.E);
    expect(f1).toBeCloseTo(-1, 6);
    expect(fe).toBeCloseTo(0, 6);

    const res = evaluateByPartsDefiniteIntegral('hidden-factor-logarithm', 1, Math.E, 1.0, 100);
    expect(res.analyticalVal).toBeCloseTo(1.0, 6);
    expect(res.numericalRiemannVal).toBeCloseTo(1.0, 4);
    expect(res.absoluteError).toBeLessThan(1e-3);
  });

  it('Model 3 (Tabular Quadratic × Exponential): evaluates golden case int_0^1 x^2 e^x dx = e - 2 ≈ 0.718282', () => {
    // f(x) = x^2 e^x, F(x) = (x^2 - 2x + 2)e^x
    const expected = Math.E - 2; // ~0.7182818
    const res = evaluateByPartsDefiniteIntegral('tabular-quadratic-exponential', 0, 1, 1.0, 100);
    expect(res.analyticalVal).toBeCloseTo(expected, 6);
    expect(res.analyticalVal).toBeCloseTo(0.718282, 5);
    expect(res.numericalRiemannVal).toBeCloseTo(expected, 4);
    expect(res.absoluteError).toBeLessThan(1e-4);
  });

  it('Model 4 (Looping Trig-Exponential): evaluates golden case on [0, pi/2] ≈ 1.905239', () => {
    // f(x) = e^x cos x, F(x) = (e^x / 2)(sin x + cos x)
    // F(pi/2) - F(0) = (e^(pi/2) - 1)/2
    const expected = (Math.exp(Math.PI / 2) - 1) / 2; // ~1.905239
    const res = evaluateByPartsDefiniteIntegral('looping-trig-exponential', 0, Math.PI / 2, 1.0, 100);
    expect(res.analyticalVal).toBeCloseTo(expected, 6);
    expect(res.analyticalVal).toBeCloseTo(1.905239, 5);
    expect(res.numericalRiemannVal).toBeCloseTo(expected, 4);
    expect(res.absoluteError).toBeLessThan(1e-3);
  });

  it('verifies FTC derivative check F\'(x) == f(x) for all 4 models', () => {
    const cases = [
      { id: 'linear-poly-exponential' as const, x: 0.7 },
      { id: 'hidden-factor-logarithm' as const, x: 2.0 },
      { id: 'tabular-quadratic-exponential' as const, x: 0.5 },
      { id: 'looping-trig-exponential' as const, x: 0.8 }
    ];

    for (const c of cases) {
      const ftc = verifyByPartsFTC(c.id, c.x);
      expect(ftc.delta).toBeLessThan(1e-4);
      expect(ftc.numericDerivativeAtPoint).toBeCloseTo(ftc.integrandAtPoint, 3);
    }
  });

  it('generates curve points and tabular rows correctly', () => {
    const pts = generateByPartsCurvePoints('linear-poly-exponential', 0, 2, 20, 1.0, 0.5, 1.5);
    expect(pts.length).toBe(21);
    expect(pts[0]!.x).toBeCloseTo(0, 5);
    expect(pts[pts.length - 1]!.x).toBeCloseTo(2, 5);

    const inside = pts.filter((p) => p.isInsideInterval);
    expect(inside.length).toBeGreaterThan(5);

    const rows = getTabularRows('tabular-quadratic-exponential');
    expect(rows.length).toBe(4);
    expect(rows[0]!.sign).toBe('+');
    expect(rows[1]!.sign).toBe('-');
    expect(rows[2]!.sign).toBe('+');
    expect(rows[3]!.sign).toBe('-');
  });

  it('provides LIATE priority rule list with 5 categories', () => {
    const liate = getLiateRuleList();
    expect(liate.length).toBe(5);
    expect(liate.map((l) => l.letter).join('')).toBe('LIATE');
    expect(liate[0]!.categoryEn).toContain('Logarithmic');
    expect(liate[4]!.categoryEn).toContain('Exponential');
  });

  it('calculates complete by-parts state with bilingual derivation steps', () => {
    const state = calculateByPartsState('tabular-quadratic-exponential', 1.0, 0, 1, 40);
    expect(state.modelId).toBe('tabular-quadratic-exponential');
    expect(state.definiteResult.analyticalVal).toBeCloseTo(0.718282, 5);
    expect(state.ftcCheck.delta).toBeLessThan(1e-4);
    expect(state.stepByStepStepsTr.length).toBe(4);
    expect(state.stepByStepStepsEn.length).toBe(4);
    expect(state.stepByStepStepsTr[0]).toContain('Tablo Yöntemi');
    expect(state.stepByStepStepsEn[0]).toContain('Tabular');
  });

  it('has valid metadata for all models in BY_PARTS_MODELS', () => {
    const keys = Object.keys(BY_PARTS_MODELS);
    expect(keys.length).toBe(4);
    for (const key of keys) {
      const meta = BY_PARTS_MODELS[key as keyof typeof BY_PARTS_MODELS];
      expect(meta.nameTr).toBeTruthy();
      expect(meta.nameEn).toBeTruthy();
      expect(meta.uChoiceLatex).toBeTruthy();
      expect(meta.dvChoiceLatex).toBeTruthy();
    }
  });
});
