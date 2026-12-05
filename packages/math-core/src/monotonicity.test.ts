import { describe, expect, it } from 'vitest';
import {
  MONOTONICITY_MODELS,
  evaluateMonotonicity,
  evaluateMonotonicityFunction,
  getModelCriticalAbscissas,
  getMonotonicityModelMeta,
  simulateGradientDescentAndMomentum
} from './monotonicity';

describe('Thomas 4.3 Monotonic Functions and the First Derivative Test Math Core', () => {
  it('tüm 4 modelin üstverilerini ve modeller listesini eksiksiz sağlar', () => {
    expect(MONOTONICITY_MODELS).toHaveLength(4);
    const meta = getMonotonicityModelMeta('cubic-poly');
    expect(meta.id).toBe('cubic-poly');
    expect(meta.nameTr).toContain('Kübik Polinom');
    expect(meta.nameEn).toContain('Cubic Polynomial');
  });

  describe('Model 1: Kübik Polinom f(x) = x³ - 3x² - 9x + 5', () => {
    it('fonksiyon ve türev değerlerini doğrular', () => {
      // f(-1) = -1 - 3 + 9 + 5 = 10; f'(-1) = 3 - (-6) - 9 = 0
      const atNeg1 = evaluateMonotonicityFunction('cubic-poly', -1);
      expect(atNeg1.y).toBeCloseTo(10);
      expect(atNeg1.derivative).toBeCloseTo(0);

      // f(3) = 27 - 27 - 27 + 5 = -22; f'(3) = 27 - 18 - 9 = 0
      const at3 = evaluateMonotonicityFunction('cubic-poly', 3);
      expect(at3.y).toBeCloseTo(-22);
      expect(at3.derivative).toBeCloseTo(0);
    });

    it('kritik noktaları doğru bulur ve Birinci Türev Testi ile sınıflandırır', () => {
      const res = evaluateMonotonicity('cubic-poly', -3.5, 5.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const { criticalPoints, intervals } = res.value;
      expect(criticalPoints).toHaveLength(2);

      // Critical Point 1: x = -1 (Local Max)
      const cp1 = criticalPoints[0]!;
      expect(cp1.x).toBeCloseTo(-1);
      expect(cp1.y).toBeCloseTo(10);
      expect(cp1.type).toBe('local-max');
      expect(cp1.leftSign).toBe('+');
      expect(cp1.rightSign).toBe('-');

      // Critical Point 2: x = 3 (Local Min)
      const cp2 = criticalPoints[1]!;
      expect(cp2.x).toBeCloseTo(3);
      expect(cp2.y).toBeCloseTo(-22);
      expect(cp2.type).toBe('local-min');
      expect(cp2.leftSign).toBe('-');
      expect(cp2.rightSign).toBe('+');

      // Intervals: 3 intervals: (+), (-), (+)
      expect(intervals).toHaveLength(3);
      expect(intervals[0]!.sign).toBe('+');
      expect(intervals[0]!.behaviorTr).toBe('Artan');
      expect(intervals[1]!.sign).toBe('-');
      expect(intervals[1]!.behaviorTr).toBe('Azalan');
      expect(intervals[2]!.sign).toBe('+');
      expect(intervals[2]!.behaviorTr).toBe('Artan');
    });
  });

  describe('Model 2: Rasyonel Fonksiyon f(x) = x / (x² + 1)', () => {
    it('kritik noktaları x = -1 (yerel min) ve x = 1 (yerel maks) olarak bulur', () => {
      const res = evaluateMonotonicity('rational-smooth', -4.0, 4.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const { criticalPoints, intervals } = res.value;
      expect(criticalPoints).toHaveLength(2);

      const cpMin = criticalPoints[0]!;
      expect(cpMin.x).toBeCloseTo(-1);
      expect(cpMin.y).toBeCloseTo(-0.5);
      expect(cpMin.type).toBe('local-min');
      expect(cpMin.leftSign).toBe('-');
      expect(cpMin.rightSign).toBe('+');

      const cpMax = criticalPoints[1]!;
      expect(cpMax.x).toBeCloseTo(1);
      expect(cpMax.y).toBeCloseTo(0.5);
      expect(cpMax.type).toBe('local-max');
      expect(cpMax.leftSign).toBe('+');
      expect(cpMax.rightSign).toBe('-');

      expect(intervals).toHaveLength(3);
      expect(intervals[0]!.sign).toBe('-');
      expect(intervals[1]!.sign).toBe('+');
      expect(intervals[2]!.sign).toBe('-');
    });
  });

  describe('Model 3: Keskin Nokta / Kesirli Üs f(x) = x^{4/3} - 4x^{1/3}', () => {
    it('x = 0 noktasında türevin tanımsız olduğunu ve ekstremum oluşturmadığını doğrular', () => {
      const eval0 = evaluateMonotonicityFunction('cusp-fractional', 0);
      expect(eval0.y).toBe(0);
      expect(eval0.derivative).toBeNull();

      const res = evaluateMonotonicity('cusp-fractional', -2.0, 5.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const { criticalPoints, intervals } = res.value;
      expect(criticalPoints).toHaveLength(2);

      // x = 0: Neither (left -, right -)
      const cp0 = criticalPoints[0]!;
      expect(cp0.x).toBeCloseTo(0);
      expect(cp0.isDifferentiable).toBe(false);
      expect(cp0.type).toBe('neither-terrace');
      expect(cp0.leftSign).toBe('-');
      expect(cp0.rightSign).toBe('-');

      // x = 1: Local Min (left -, right +)
      const cp1 = criticalPoints[1]!;
      expect(cp1.x).toBeCloseTo(1);
      expect(cp1.y).toBeCloseTo(-3);
      expect(cp1.type).toBe('local-min');
      expect(cp1.leftSign).toBe('-');
      expect(cp1.rightSign).toBe('+');

      expect(intervals).toHaveLength(3);
      expect(intervals[0]!.sign).toBe('-'); // (-2, 0)
      expect(intervals[1]!.sign).toBe('-'); // (0, 1)
      expect(intervals[2]!.sign).toBe('+'); // (1, 5)
    });
  });

  describe('Model 4: Teras / Durgun Nokta f(x) = x³', () => {
    it('x = 0 noktasında türev sıfır olmasına rağmen işaret değişmediğinden ekstremum olmadığını kanıtlar', () => {
      const res = evaluateMonotonicity('terrace-cubic', -2.5, 2.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const { criticalPoints, intervals } = res.value;
      expect(criticalPoints).toHaveLength(1);

      const cp = criticalPoints[0]!;
      expect(cp.x).toBeCloseTo(0);
      expect(cp.y).toBeCloseTo(0);
      expect(cp.type).toBe('neither-terrace');
      expect(cp.leftSign).toBe('+');
      expect(cp.rightSign).toBe('+');

      expect(intervals).toHaveLength(2);
      expect(intervals[0]!.sign).toBe('+');
      expect(intervals[1]!.sign).toBe('+');
    });
  });

  describe('Hata Yönetimi ve Sınır Koşulları', () => {
    it('domainMin >= domainMax olduğunda DOMAIN hatası döndürür', () => {
      const res = evaluateMonotonicity('cubic-poly', 5, 2);
      expect(res.ok).toBe(false);
      if (!res.ok) {
        expect(res.issues[0]?.code).toBe('DOMAIN');
      }
    });

    it('aralık dışında kalan kritik noktaları filtreler', () => {
      // For cubic-poly, critical points are -1 and 3. On [0, 2], neither should be present.
      const pts = getModelCriticalAbscissas('cubic-poly', 0, 2);
      expect(pts).toHaveLength(0);
    });
  });

  describe('Yapay Zekâ ve Optimizasyon Köprüsü: Plato & Momentum Simülasyonu', () => {
    it('momentum optimizasyonunun teras / plato bölgesini SGDye göre daha hızlı aştığını doğrular', () => {
      const sim = simulateGradientDescentAndMomentum(2.0, 0.05, 0.85, 20);
      expect(sim.ok).toBe(true);
      if (!sim.ok) return;

      const { vanillaSteps, momentumSteps, momentumEscaped } = sim.value;
      expect(vanillaSteps).toHaveLength(20);
      expect(momentumSteps).toHaveLength(20);

      // Final W for momentum should be significantly smaller (further along descent)
      const lastVanilla = vanillaSteps[vanillaSteps.length - 1]!.w;
      const lastMom = momentumSteps[momentumSteps.length - 1]!.w;
      expect(lastMom).toBeLessThan(lastVanilla);
      expect(momentumEscaped).toBe(true);
    });

    it('geçersiz optimizasyon parametrelerinde hata döner', () => {
      const invalid = simulateGradientDescentAndMomentum(2.0, -0.01, 0.85, 20);
      expect(invalid.ok).toBe(false);
    });
  });
});
