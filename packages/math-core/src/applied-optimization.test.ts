import { describe, expect, it } from 'vitest';
import {
  evaluateAppliedOptimization,
  evaluateOptimizationFunction,
  getAnalyticalOptimum,
  getOptimizationModelMeta,
  OPTIMIZATION_MODELS,
  simulateGradientDescentOptimization,
} from './applied-optimization';

describe("Thomas 4.6 Uygulamalı Optimizasyon (Applied Optimization) Math Engine", () => {
  describe('Model 1: Açık Üstlü Kutu Hacim Maksimizasyonu (L = 24 cm)', () => {
    it('analitik olarak x* = 4 cm ve V_max = 1024 cm^3 olduğunu doğrular', () => {
      const optimum = getAnalyticalOptimum('box-folding');
      expect(optimum.optimalX).toBe(4.0);
      expect(optimum.optimalValue).toBe(1024.0);
      expect(optimum.classification).toBe('local-maximum');
      expect(optimum.secondDerivativeAtOptimum).toBe(-96.0);
      expect(optimum.associatedVariables.baseWidth).toBe(16.0);
      expect(optimum.associatedVariables.height).toBe(4.0);
    });

    it('türev kökü x = 4 için f\'(4) = 0 ve f\'\'(4) < 0 olduğunu doğrular', () => {
      const { fVal, fPrime, fDoublePrime } = evaluateOptimizationFunction('box-folding', 4.0);
      expect(fVal).toBe(1024.0);
      expect(fPrime).toBeCloseTo(0.0, 6);
      expect(fDoublePrime).toBeLessThan(0);
    });

    it('tam değerlendirme fonksiyonu eğri ve sınır noktalarını doğru üretir', () => {
      const res = evaluateAppliedOptimization('box-folding', 4.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.currentEval.isLocalExtremum).toBe(true);
      expect(res.value.curve.length).toBeGreaterThan(50);
      expect(res.value.endpointEvaluations[0].fVal).toBeGreaterThanOrEqual(0);
      expect(res.value.endpointEvaluations[1].fVal).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Model 2: Silindirik Teneke Kutu Maliyet Minimizasyonu (V = 1000 cm³)', () => {
    it('Thomas değişmezi h = 2r (h/r = 2.0) ve r = ∛(500/π) olduğunu doğrular', () => {
      const optimum = getAnalyticalOptimum('cylindrical-can');
      const expectedR = Math.cbrt(1000.0 / (2.0 * Math.PI));
      expect(optimum.optimalX).toBeCloseTo(expectedR, 4);
      expect(optimum.associatedVariables.ratio_h_over_r).toBeCloseTo(2.0, 5);
      expect(optimum.classification).toBe('local-minimum');
      expect(optimum.secondDerivativeAtOptimum).toBeGreaterThan(0);
      expect(optimum.optimalValue).toBeCloseTo(553.58, 1);
    });

    it('r* noktasında alan türevinin sıfır olduğunu doğrular', () => {
      const optimum = getAnalyticalOptimum('cylindrical-can');
      const { fPrime, fDoublePrime } = evaluateOptimizationFunction(
        'cylindrical-can',
        optimum.optimalX
      );
      expect(fPrime).toBeCloseTo(0.0, 4);
      expect(fDoublePrime).toBeGreaterThan(0);
    });
  });

  describe('Model 3: Fermat En Kısa Süre / Cankurtaran Problemi (Snell Yasası)', () => {
    it('Snell kırılma yasası oranının tam 1.0 olduğunu doğrular', () => {
      const optimum = getAnalyticalOptimum('fermat-lifeguard');
      expect(optimum.classification).toBe('local-minimum');
      expect(optimum.secondDerivativeAtOptimum).toBeGreaterThan(0);
      expect(optimum.associatedVariables.snellRatio).toBeCloseTo(1.0, 2);
    });

    it('optimum x noktasında T\'(x) = 0 olduğunu doğrular', () => {
      const optimum = getAnalyticalOptimum('fermat-lifeguard');
      const { fPrime } = evaluateOptimizationFunction('fermat-lifeguard', optimum.optimalX);
      expect(fPrime).toBeCloseTo(0.0, 3);
    });
  });

  describe('Model 4: Nehir Kenarı Çit Alanı Maksimizasyonu (L = 100 m)', () => {
    it('x* = 25m, y* = 50m ve A_max = 1250 m² olduğunu doğrular', () => {
      const optimum = getAnalyticalOptimum('river-fence');
      expect(optimum.optimalX).toBe(25.0);
      expect(optimum.optimalValue).toBe(1250.0);
      expect(optimum.associatedVariables.ratio_y_over_x).toBe(2.0);
      expect(optimum.classification).toBe('local-maximum');
    });

    it('x = 25 noktasında türevin sıfır ve ikinci türevin negatif olduğunu doğrular', () => {
      const { fVal, fPrime, fDoublePrime } = evaluateOptimizationFunction('river-fence', 25.0);
      expect(fVal).toBe(1250.0);
      expect(fPrime).toBe(0.0);
      expect(fDoublePrime).toBe(-4.0);
    });
  });

  describe('Hata Yönetimi ve Metadata Bütünlüğü', () => {
    it('4 modelin metadata tanımları eksiksizdir', () => {
      expect(OPTIMIZATION_MODELS).toHaveLength(4);
      for (const m of OPTIMIZATION_MODELS) {
        expect(getOptimizationModelMeta(m.id)).toBeDefined();
        expect(m.formulaLatex).toBeDefined();
        expect(m.derivativeLatex).toBeDefined();
      }
    });

    it('dMin >= dMax durumunda DOMAIN hatası döndürür', () => {
      const res = evaluateAppliedOptimization('box-folding', 4.0, 10.0, 5.0);
      expect(res.ok).toBe(false);
      if (!res.ok) {
        expect(res.issues[0]?.code).toBe('DOMAIN');
      }
    });
  });

  describe('Yapay Zekâ Köprüsü: Kademeli Gradyan İnişi/Çıkışı (Gradient Descent/Ascent)', () => {
    it('kutu hacim maksimizasyonunda gradyan çıkışı x = 4 optimumuna yakınsar', () => {
      // Box volume ascent starting from x0 = 1.0, learning rate 0.003
      const sim = simulateGradientDescentOptimization('box-folding', 1.0, 0.003, 20);
      expect(sim.ok).toBe(true);
      if (!sim.ok) return;

      expect(sim.value.steps.length).toBeGreaterThan(10);
      const lastX = sim.value.steps[sim.value.steps.length - 1]!.x;
      expect(lastX).toBeCloseTo(4.0, 0); // Reaches vicinity of 4.0
    });

    it('silindir kutu maliyet minimizasyonunda gradyan inişi r* ≈ 5.42 değerine yakınsar', () => {
      // Cylinder area descent starting from r0 = 8.0, learning rate 0.008
      const sim = simulateGradientDescentOptimization('cylindrical-can', 8.0, 0.008, 25);
      expect(sim.ok).toBe(true);
      if (!sim.ok) return;

      const lastX = sim.value.steps[sim.value.steps.length - 1]!.x;
      expect(lastX).toBeLessThan(8.0);
      expect(lastX).toBeGreaterThan(5.0);
    });
  });
});
