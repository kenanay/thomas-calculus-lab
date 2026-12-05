import { describe, expect, it } from 'vitest';
import {
  CONCAVITY_MODELS,
  evaluateConcavity,
  evaluateConcavityFunction,
  getConcavityCriticalAbscissas,
  getConcavityModelMeta,
  getInflectionAbscissas,
  simulateNewtonVsGradientDescent
} from './concavity';

describe('Thomas 4.4 Concavity and Curve Sketching Math Core', () => {
  it('tüm 4 modelin üstverilerini eksiksiz sağlar', () => {
    expect(CONCAVITY_MODELS).toHaveLength(4);
    const meta = getConcavityModelMeta('quartic-w');
    expect(meta.id).toBe('quartic-w');
    expect(meta.nameTr).toContain('Dördüncü Derece');
    expect(meta.nameEn).toContain('Quartic Polynomial');
  });

  describe('Model 1: Dördüncü Derece Polinom f(x) = x⁴ - 4x³ + 10', () => {
    it('fonksiyon, 1. türev ve 2. türev değerlerini tam hesaplar', () => {
      // f(0) = 10, f'(0) = 0, f''(0) = 0
      const at0 = evaluateConcavityFunction('quartic-w', 0);
      expect(at0.y).toBe(10);
      expect(at0.fPrime).toBe(0);
      expect(at0.fDoublePrime).toBe(0);

      // f(3) = 81 - 108 + 10 = -17, f'(3) = 4(27) - 12(9) = 0, f''(3) = 12(9) - 24(3) = 36
      const at3 = evaluateConcavityFunction('quartic-w', 3);
      expect(at3.y).toBe(-17);
      expect(at3.fPrime).toBe(0);
      expect(at3.fDoublePrime).toBe(36);
    });

    it('2. Türev Testi ile x = 0 (kararsız) ve x = 3 (yerel min) noktalarını sınıflandırır', () => {
      const res = evaluateConcavity('quartic-w', -1.5, 4.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const { criticalPoints, inflectionPoints, intervals } = res.value;
      expect(criticalPoints).toHaveLength(2);

      // Critical Point 1: x = 0 (Inconclusive)
      const cp0 = criticalPoints[0]!;
      expect(cp0.x).toBeCloseTo(0);
      expect(cp0.fDoublePrime).toBeCloseTo(0);
      expect(cp0.testResult).toBe('inconclusive');

      // Critical Point 2: x = 3 (Local Min)
      const cp3 = criticalPoints[1]!;
      expect(cp3.x).toBeCloseTo(3);
      expect(cp3.y).toBeCloseTo(-17);
      expect(cp3.fDoublePrime).toBeCloseTo(36);
      expect(cp3.testResult).toBe('local-min');

      // Inflection Points: x = 0 and x = 2
      expect(inflectionPoints).toHaveLength(2);
      expect(inflectionPoints[0]!.x).toBeCloseTo(0);
      expect(inflectionPoints[0]!.y).toBeCloseTo(10);
      expect(inflectionPoints[0]!.leftConcavity).toBe('up');
      expect(inflectionPoints[0]!.rightConcavity).toBe('down');

      expect(inflectionPoints[1]!.x).toBeCloseTo(2);
      expect(inflectionPoints[1]!.y).toBeCloseTo(-6);
      expect(inflectionPoints[1]!.leftConcavity).toBe('down');
      expect(inflectionPoints[1]!.rightConcavity).toBe('up');

      // Intervals: 3 intervals (up, down, up)
      expect(intervals).toHaveLength(3);
      expect(intervals[0]!.concavity).toBe('up');
      expect(intervals[1]!.concavity).toBe('down');
      expect(intervals[2]!.concavity).toBe('up');
    });
  });

  describe('Model 2: Klasik Kübik f(x) = x³ - 3x', () => {
    it('x = -1 yerel maks, x = 1 yerel min ve x = 0 büküm noktasını doğrular', () => {
      const res = evaluateConcavity('cubic-classic', -2.5, 2.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const { criticalPoints, inflectionPoints, intervals } = res.value;
      expect(criticalPoints).toHaveLength(2);

      // x = -1: local max (f'' = -6 < 0)
      const cpMax = criticalPoints[0]!;
      expect(cpMax.x).toBeCloseTo(-1);
      expect(cpMax.y).toBeCloseTo(2);
      expect(cpMax.fDoublePrime).toBeCloseTo(-6);
      expect(cpMax.testResult).toBe('local-max');

      // x = 1: local min (f'' = 6 > 0)
      const cpMin = criticalPoints[1]!;
      expect(cpMin.x).toBeCloseTo(1);
      expect(cpMin.y).toBeCloseTo(-2);
      expect(cpMin.fDoublePrime).toBeCloseTo(6);
      expect(cpMin.testResult).toBe('local-min');

      // x = 0: Inflection point
      expect(inflectionPoints).toHaveLength(1);
      expect(inflectionPoints[0]!.x).toBeCloseTo(0);
      expect(inflectionPoints[0]!.y).toBeCloseTo(0);

      // Intervals: down on (-2.5, 0), up on (0, 2.5)
      expect(intervals).toHaveLength(2);
      expect(intervals[0]!.concavity).toBe('down');
      expect(intervals[1]!.concavity).toBe('up');
    });
  });

  describe('Model 3: Rasyonel Çan Eğrisi f(x) = 1 / (x² + 1)', () => {
    it('x = 0 yerel maksimumunu ve x = ±1/√3 büküm noktalarını bulur', () => {
      const res = evaluateConcavity('rational-bell', -3.0, 3.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const { criticalPoints, inflectionPoints } = res.value;
      expect(criticalPoints).toHaveLength(1);
      expect(criticalPoints[0]!.x).toBeCloseTo(0);
      expect(criticalPoints[0]!.testResult).toBe('local-max');

      expect(inflectionPoints).toHaveLength(2);
      const sqrt3Inv = 1 / Math.sqrt(3);
      expect(inflectionPoints[0]!.x).toBeCloseTo(-sqrt3Inv);
      expect(inflectionPoints[1]!.x).toBeCloseTo(sqrt3Inv);
      expect(inflectionPoints[0]!.y).toBeCloseTo(0.75);
      expect(inflectionPoints[1]!.y).toBeCloseTo(0.75);
    });
  });

  describe("Model 4: f''(0) = 0 Kararsızlık Testi f(x) = x⁴", () => {
    it('2. türev sıfır olmasına rağmen büküm noktası olmadığını doğrular', () => {
      const res = evaluateConcavity('power-inconclusive', -2.0, 2.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const { criticalPoints, inflectionPoints, intervals } = res.value;
      expect(criticalPoints).toHaveLength(1);
      expect(criticalPoints[0]!.testResult).toBe('inconclusive');

      // f''(x) = 12x^2 >= 0 everywhere; no sign change => NO inflection points!
      expect(inflectionPoints).toHaveLength(0);
      expect(intervals).toHaveLength(1);
      expect(intervals[0]!.concavity).toBe('up');
    });
  });

  describe('Hata Yönetimi ve Sınır Koşulları', () => {
    it('domainMin >= domainMax olduğunda DOMAIN hatası döndürür', () => {
      const res = evaluateConcavity('quartic-w', 4, 1);
      expect(res.ok).toBe(false);
      if (!res.ok) {
        expect(res.issues[0]?.code).toBe('DOMAIN');
      }
    });

    it('aralık dışındaki aday noktaları filtreler', () => {
      // Inflection points of quartic-w are 0 and 2. On [5, 10], none should exist.
      const infl = getInflectionAbscissas('quartic-w', 5, 10);
      expect(infl).toHaveLength(0);

      const crit = getConcavityCriticalAbscissas('quartic-w', 5, 10);
      expect(crit).toHaveLength(0);
    });
  });

  describe('Yapay Zekâ ve Optimizasyon Köprüsü: Newton-Raphson vs SGD', () => {
    it('Newton yönteminin kuadratik vadi tabanına 1 adımda ulaştığını doğrular', () => {
      const sim = simulateNewtonVsGradientDescent(3.0, 8.0, 0.08, 6);
      expect(sim.ok).toBe(true);
      if (!sim.ok) return;

      const { newtonSteps, gradientSteps } = sim.value;
      expect(newtonSteps).toHaveLength(7);
      expect(gradientSteps).toHaveLength(7);

      // Newton reaches exact zero at iteration 1
      expect(newtonSteps[1]!.w).toBeCloseTo(0);

      // Gradient descent is still positive after 1 iteration
      expect(gradientSteps[1]!.w).toBeGreaterThan(0.5);
    });

    it('geçersiz optimizasyon parametrelerinde hata döner', () => {
      const invalid = simulateNewtonVsGradientDescent(3.0, -2.0, 0.15, 6);
      expect(invalid.ok).toBe(false);
    });
  });
});
