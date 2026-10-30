import {describe, expect, it} from 'vitest';
import {
  computeBinaryCrossEntropy,
  computePointReflection,
  evaluateForwardFunction,
  evaluateInverseFunction,
  generatePairCurvePoints,
  testHorizontalLine
} from './inverse-logarithm';

describe('Thomas 1.6 Inverse Functions & Logarithms Math Core', () => {
  describe('evaluateForwardFunction & evaluateInverseFunction', () => {
    it('e^x ve ln(x) ters fonksiyon çiftini doğru hesaplar', () => {
      const yF = evaluateForwardFunction('exp-ln', 1);
      expect(yF).toBeCloseTo(Math.E, 6);

      const yInv = evaluateInverseFunction('exp-ln', Math.E);
      expect(yInv).toBeCloseTo(1, 6);

      // ln(1) = 0
      expect(evaluateInverseFunction('exp-ln', 1)).toBe(0);

      // ln(x <= 0) tanımsızdır (null döner)
      expect(evaluateInverseFunction('exp-ln', 0)).toBeNull();
      expect(evaluateInverseFunction('exp-ln', -2)).toBeNull();
    });

    it('x^3 ve cbrt(x) negatif ve pozitif değerlerde tersini doğrular', () => {
      expect(evaluateForwardFunction('cube-cbrt', 2)).toBe(8);
      expect(evaluateInverseFunction('cube-cbrt', 8)).toBe(2);

      expect(evaluateForwardFunction('cube-cbrt', -2)).toBe(-8);
      expect(evaluateInverseFunction('cube-cbrt', -8)).toBe(-2);
    });

    it('kısıtlı x^2 (x >= 0) için ters sqrt(x) mevcuttur', () => {
      expect(evaluateForwardFunction('square-restricted', 3)).toBe(9);
      expect(evaluateInverseFunction('square-restricted', 9)).toBe(3);

      // Negatif x kısıtlı tanım kümesi dışıdır
      expect(evaluateForwardFunction('square-restricted', -2)).toBeNull();
    });

    it('kısıtsız x^2 fonksiyonunun global tersi yoktur (null döner)', () => {
      expect(evaluateForwardFunction('square-unrestricted', -3)).toBe(9);
      expect(evaluateForwardFunction('square-unrestricted', 3)).toBe(9);
      expect(evaluateInverseFunction('square-unrestricted', 9)).toBeNull();
    });

    it('2^x ve log2(x) çiftini doğrular', () => {
      expect(evaluateForwardFunction('exp2-log2', 3)).toBe(8);
      expect(evaluateInverseFunction('exp2-log2', 8)).toBe(3);
    });
  });

  describe('testHorizontalLine (Yatay Doğru Testi)', () => {
    it('kısıtsız x^2 için y=4 doğrusu 2 kesişim üretir ve testi GEÇEMEZ', () => {
      const res = testHorizontalLine('square-unrestricted', 4);
      expect(res.passesTest).toBe(false);
      expect(res.intersections).toHaveLength(2);
      expect(res.intersections[0]!.x).toBeCloseTo(-2, 5);
      expect(res.intersections[1]!.x).toBeCloseTo(2, 5);
    });

    it('kısıtlı x^2 (x >= 0) için y=4 doğrusu tek kesişim üretir ve testi GEÇER', () => {
      const res = testHorizontalLine('square-restricted', 4);
      expect(res.passesTest).toBe(true);
      expect(res.intersections).toHaveLength(1);
      expect(res.intersections[0]!.x).toBeCloseTo(2, 5);
    });

    it('e^x için y=2 doğrusu tek kesişim üretir ve birebirdir', () => {
      const res = testHorizontalLine('exp-ln', 2);
      expect(res.passesTest).toBe(true);
      expect(res.intersections).toHaveLength(1);
      expect(res.intersections[0]!.x).toBeCloseTo(Math.log(2), 6);
    });
  });

  describe('computePointReflection', () => {
    it('(a, b) noktasının y=x köşegenine göre yansıması (b, a) noktasıdır', () => {
      const ref = computePointReflection(2, 5);
      expect(ref.original).toEqual({x: 2, y: 5});
      expect(ref.reflected).toEqual({x: 5, y: 2});
      expect(ref.midpointOnDiagonal).toEqual({x: 3.5, y: 3.5});
      // Midpoint lies on y = x
      expect(ref.midpointOnDiagonal.x).toBe(ref.midpointOnDiagonal.y);
    });
  });

  describe('generatePairCurvePoints', () => {
    it('f ve f^-1 eğri noktalarını üretir', () => {
      const {fPoints, fInvPoints} = generatePairCurvePoints('exp-ln', -2, 2, 20);
      expect(fPoints.length).toBeGreaterThan(10);
      expect(fInvPoints.length).toBeGreaterThan(5);
    });
  });

  describe('computeBinaryCrossEntropy (AI Bridge)', () => {
    it('doğru tahmin yüksek olasılık aldığında kayıp küçüktür', () => {
      const resGood = computeBinaryCrossEntropy(1, 0.95);
      expect(resGood.loss).toBeLessThan(0.1);

      const resBad = computeBinaryCrossEntropy(1, 0.05);
      expect(resBad.loss).toBeGreaterThan(2.5);
      expect(resBad.loss).toBeGreaterThan(resGood.loss);
    });

    it('negatif sınıfta (y=0) düşük olasılık tahmini düşük kayıp üretir', () => {
      const res = computeBinaryCrossEntropy(0, 0.05);
      expect(res.loss).toBeLessThan(0.1);
    });

    it('aşırı uç tahminlerde (p ~ 0) epsilon kırpması ile NaN önlenir', () => {
      const res = computeBinaryCrossEntropy(1, 0.0);
      expect(Number.isFinite(res.loss)).toBe(true);
      expect(res.loss).toBeGreaterThan(30);
    });
  });
});
