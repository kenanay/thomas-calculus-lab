import { describe, expect, it } from 'vitest';
import {
  NEWTON_MODELS,
  compareGdVsNewtonOptimization,
  evaluateModelFunction,
  evaluateNewtonsMethod,
  generateModelCurve,
} from './newtons-method';

describe('Newton Method Math Core', () => {
  it('4 kanonik model metadata listesinde eksiksiz tanımlıdır', () => {
    expect(NEWTON_MODELS).toHaveLength(4);
    const ids = NEWTON_MODELS.map((m) => m.id);
    expect(ids).toContain('square-root-two');
    expect(ids).toContain('cubic-Calculus');
    expect(ids).toContain('cosine-crossing');
    expect(ids).toContain('pathological-cycle');
  });

  it('square-root-two: x0 = 1 ile 4 adımda sqrt(2) altın değerlerine karesel yakınsar', () => {
    const res = evaluateNewtonsMethod('square-root-two', 1.0, 6, 1e-12);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const val = res.value;
    expect(val.converged).toBe(true);
    expect(val.status).toBe('converged');

    // Step 0: x0 = 1.0 -> x1 = 1.5
    expect(val.steps[0]?.xCurrent).toBe(1.0);
    expect(val.steps[0]?.fCurrent).toBe(-1.0);
    expect(val.steps[0]?.fPrimeCurrent).toBe(2.0);
    expect(val.steps[0]?.xNext).toBe(1.5);
    expect(val.steps[0]?.error).toBe(0.5);

    // Step 1: x1 = 1.5 -> x2 = 1.4166666666666667
    expect(val.steps[1]?.xCurrent).toBe(1.5);
    expect(val.steps[1]?.xNext).toBeCloseTo(1.4166666667, 8);

    // Step 2: x2 -> x3 = 1.414215686
    expect(val.steps[2]?.xNext).toBeCloseTo(1.414215686, 8);

    // Step 3: x3 -> x4 = 1.414213562 (exact sqrt 2)
    expect(val.steps[3]?.xNext).toBeCloseTo(Math.SQRT2, 10);

    // Final root estimate
    expect(val.rootEstimate).toBeCloseTo(Math.SQRT2, 11);
  });

  it('cubic-Kalkülüs: x0 = 1.0 ile Kalkülüs kanonik köküne (≈ 1.324718) yakınsar', () => {
    const res = evaluateNewtonsMethod('cubic-Calculus', 1.0, 8, 1e-11);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const val = res.value;
    expect(val.converged).toBe(true);
    expect(val.status).toBe('converged');

    // Step 0: x0 = 1 -> f(1) = -1, f'(1) = 2 => x1 = 1.5
    expect(val.steps[0]?.xNext).toBe(1.5);

    // Final root is Calculus root x ≈ 1.324717957
    expect(val.rootEstimate).toBeCloseTo(1.324717957, 6);
    expect(Math.abs(val.finalF)).toBeLessThan(1e-10);
  });

  it('cosine-crossing: Dottie sayısı transandantal köküne (≈ 0.739085) yakınsar', () => {
    const res = evaluateNewtonsMethod('cosine-crossing', 0.5, 6, 1e-11);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const val = res.value;
    expect(val.converged).toBe(true);
    expect(val.rootEstimate).toBeCloseTo(0.739085133, 7);
  });

  it('pathological-cycle: x^3 - 5x modelinde x0 = 1 ile 2-döngü tuzağını yakalar', () => {
    const res = evaluateNewtonsMethod('pathological-cycle', 1.0, 6);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const val = res.value;
    expect(val.status).toBe('cycle-detected');
    expect(val.converged).toBe(false);

    // Step 0: x = 1 -> x_next = -1
    expect(val.steps[0]?.xCurrent).toBe(1.0);
    expect(val.steps[0]?.xNext).toBe(-1.0);

    // Step 1: x = -1 -> x_next = 1
    expect(val.steps[1]?.xCurrent).toBe(-1.0);
    expect(val.steps[1]?.xNext).toBe(1.0);
  });

  it('horizontal-tangent: fPrime ≈ 0 olduğunda sıfıra bölme hatasını yakalar ve çökmez', () => {
    // For x^2 - 2, f'(0) = 0
    const res = evaluateNewtonsMethod('square-root-two', 0.0, 5);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.value.status).toBe('horizontal-tangent');
    expect(res.value.converged).toBe(false);
  });

  it('evaluateModelFunction tüm 4 model için f, fPrime, fDoublePrime türevlerini doğru üretir', () => {
    const m1 = evaluateModelFunction('square-root-two', 2.0);
    expect(m1.f).toBe(2.0); // 2^2 - 2
    expect(m1.fPrime).toBe(4.0); // 2*2
    expect(m1.fDoublePrime).toBe(2.0);

    const m2 = evaluateModelFunction('cubic-Calculus', 2.0);
    expect(m2.f).toBe(5.0); // 8 - 2 - 1
    expect(m2.fPrime).toBe(11.0); // 3*4 - 1
    expect(m2.fDoublePrime).toBe(12.0); // 6*2
  });

  it('generateModelCurve geçerli nokta listesi oluşturur', () => {
    const curve = generateModelCurve('square-root-two', 0, 3, 50);
    expect(curve).toHaveLength(50);
    expect(curve[0]?.x).toBe(0);
    expect(curve[49]?.x).toBe(3);
  });

  it('geçersiz veya sonsuz girdiler için hata döner', () => {
    const resNaN = evaluateNewtonsMethod('square-root-two', Number.NaN);
    expect(resNaN.ok).toBe(false);

    // @ts-expect-error invalid model id
    const resInvalid = evaluateNewtonsMethod('unknown-model', 1.0);
    expect(resInvalid.ok).toBe(false);
  });

  it('AI Optimizasyon Köprüsü: Newton yöntemi kuadratik çanakta tam 1 adımda minimuma ulaşır', () => {
    const comp = compareGdVsNewtonOptimization(4.0, 1.0, 2.0, 0.1, 5);
    expect(comp.ok).toBe(true);
    if (!comp.ok) return;

    const val = comp.value;
    expect(val.newtonConverged).toBe(true);
    expect(val.newtonFinalSteps).toBe(1);

    // In step 1, Newton is already at targetMinimum 1.0
    expect(val.steps[1]?.newtonX).toBeCloseTo(1.0, 10);
    expect(val.steps[1]?.newtonLoss).toBeCloseTo(0.0, 10);

    // GD takes multiple steps to decrease loss
    expect(val.steps[1]?.gdX).toBeGreaterThan(1.0);
    expect(val.steps[5]?.gdLoss).toBeLessThan(val.steps[0]?.gdLoss ?? 0);
  });

  it('AI Optimizasyon Köprüsü: pozitif olmayan stiffness hatası döndürür', () => {
    const comp = compareGdVsNewtonOptimization(4.0, 1.0, -1.0);
    expect(comp.ok).toBe(false);
  });
});
