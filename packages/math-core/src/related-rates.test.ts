import { describe, expect, it } from 'vitest';
import {
  evaluatePinnRateResidual,
  evaluateRelatedRate,
  RELATED_RATES_MODELS,
} from './related-rates';

describe('Related Rates Math Engine (Thomas 3.10)', () => {
  describe('Kayan Merdiven (Sliding Ladder: x^2 + y^2 = 10^2)', () => {
    it('Altın nokta: x = 6 m, dx/dt = 1 m/s için y = 8 m ve dy/dt = -0.75 m/s üretir', () => {
      const res = evaluateRelatedRate('sliding-ladder', 6.0, 1.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.secondaryVal).toBeCloseTo(8.0, 5);
      expect(res.value.secondaryRate).toBeCloseTo(-0.75, 5);
      expect(res.value.isSingular).toBe(false);
      expect(res.value.rateEquationLatex).toContain('-0.75');
    });

    it('Kayma hızı 2 m/s olduğunda düşme hızı -1.5 m/s olmalıdır', () => {
      const res = evaluateRelatedRate('sliding-ladder', 6.0, 2.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.secondaryRate).toBeCloseTo(-1.5, 5);
    });

    it('Merdiven tabanı duvara çok yakınken (x = 8 m) y = 6 m ve dy/dt = -1.3333 m/s üretir', () => {
      const res = evaluateRelatedRate('sliding-ladder', 8.0, 1.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.secondaryVal).toBeCloseTo(6.0, 5);
      expect(res.value.secondaryRate).toBeCloseTo(-8.0 / 6.0, 5);
    });

    it('Geçersiz x değeri (x <= 0 veya x >= 10) hata döndürür', () => {
      const neg = evaluateRelatedRate('sliding-ladder', -1.0, 1.0);
      expect(neg.ok).toBe(false);

      const excess = evaluateRelatedRate('sliding-ladder', 10.5, 1.0);
      expect(excess.ok).toBe(false);
    });
  });

  describe('Dolan Konik Depo (Conical Tank: V = pi/12 * h^3)', () => {
    it('Altın nokta: h = 2 m, dV/dt = 2 m³/dk için V = 2pi/3 ve dh/dt = 2/pi ≈ 0.6366 m/dk üretir', () => {
      const res = evaluateRelatedRate('conical-tank', 2.0, 2.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const expectedV = (Math.PI / 12.0) * 8.0; // 2pi / 3 ≈ 2.0944
      const expectedDh = 2.0 / Math.PI; // ≈ 0.63661977
      expect(res.value.secondaryVal).toBeCloseTo(expectedV, 4);
      expect(res.value.secondaryRate).toBeCloseTo(expectedDh, 5);
      expect(res.value.geometry.param2).toBeCloseTo(1.0, 4); // r = h/2 = 1.0 m
    });

    it('Su seviyesi h = 4 m olduğunda aynı debide yükselme hızı 4 kat yavaşlar', () => {
      const res = evaluateRelatedRate('conical-tank', 4.0, 2.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      const expectedDh = (4.0 / (Math.PI * 16.0)) * 2.0; // 0.5 / pi ≈ 0.15915
      expect(res.value.secondaryRate).toBeCloseTo(expectedDh, 5);
    });

    it('Geçersiz h <= 0 hata üretir', () => {
      const res = evaluateRelatedRate('conical-tank', 0, 2.0);
      expect(res.ok).toBe(false);
    });
  });

  describe('Büyüyen Dairesel Dalga (Expanding Circle: A = pi * r^2)', () => {
    it('Altın nokta: r = 5 cm, dr/dt = 3 cm/s için A = 25pi ve dA/dt = 30pi ≈ 94.248 cm²/s üretir', () => {
      const res = evaluateRelatedRate('expanding-circle', 5.0, 3.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.secondaryVal).toBeCloseTo(25 * Math.PI, 4);
      expect(res.value.secondaryRate).toBeCloseTo(30 * Math.PI, 4);
    });

    it('Geçersiz r <= 0 hata üretir', () => {
      const res = evaluateRelatedRate('expanding-circle', -2.0, 3.0);
      expect(res.ok).toBe(false);
    });
  });

  describe('Radar Takip İstasyonu (Radar Tracking: s^2 = x^2 + 3^2)', () => {
    it('Altın nokta: x = 4 km, dx/dt = 800 km/h için s = 5 km ve ds/dt = 640 km/h üretir', () => {
      const res = evaluateRelatedRate('radar-tracking', 4.0, 800.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.secondaryVal).toBeCloseTo(5.0, 5);
      expect(res.value.secondaryRate).toBeCloseTo(640.0, 4);
    });
  });

  describe('Şişen Küresel Balon (Spherical Balloon)', () => {
    it('Altın nokta: r = 10 cm, dr/dt = 2 cm/s için dV/dt = 800pi ≈ 2513.27 cm³/s üretir', () => {
      const res = evaluateRelatedRate('spherical-balloon', 10.0, 2.0);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.secondaryRate).toBeCloseTo(800 * Math.PI, 2);
    });
  });

  describe('PINN Fiziksel Kısıt Kaybı (Physics-Informed Neural Network Residual)', () => {
    it('Tahmin fiziksel oranla tam uyuştuğunda rezidüel ve kayıp sıfır olur', () => {
      const res = evaluatePinnRateResidual('sliding-ladder', 6.0, 1.0, -0.75);
      expect(res.residualError).toBeCloseTo(0, 5);
      expect(res.pinnLoss).toBeCloseTo(0, 5);
      expect(res.explanationTr).toContain('uyumludur');
    });

    it('Tahmin fiziksel oranı ihlal ettiğinde ceza kaybı üretir', () => {
      const res = evaluatePinnRateResidual('sliding-ladder', 6.0, 1.0, -0.50);
      expect(res.residualError).toBeCloseTo(0.25, 4);
      expect(res.pinnLoss).toBeCloseTo(0.0625, 4);
      expect(res.explanationTr).toContain('ihlal etmektedir');
    });
  });

  describe('Model Metadatası ve Sözlük Bütünlüğü', () => {
    it('5 modelin tamamı tanımlı ve geçerli parametre aralıklarına sahip', () => {
      const keys = Object.keys(RELATED_RATES_MODELS);
      expect(keys).toHaveLength(5);
      for (const key of keys) {
        const meta = RELATED_RATES_MODELS[key as keyof typeof RELATED_RATES_MODELS];
        expect(meta.defaultVal).toBeGreaterThan(0);
        expect(meta.minVal).toBeLessThan(meta.maxVal);
      }
    });
  });
});
