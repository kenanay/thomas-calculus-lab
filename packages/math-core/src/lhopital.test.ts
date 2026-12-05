import { describe, expect, it } from 'vitest';
import {
  evaluateLHopital,
  evaluateLHopitalFunctions,
  getLHopitalModelMeta,
  getLHopitalSteps,
  LHOPITAL_MODELS,
  simulateLogSumExpStability,
} from './lhopital';

describe("Thomas 4.5 Indeterminate Forms and L'Hôpital's Rule Math Core", () => {
  it('tüm 4 modelin üstverilerini eksiksiz sağlar', () => {
    expect(LHOPITAL_MODELS).toHaveLength(4);
    const m1 = getLHopitalModelMeta('sine-over-x');
    const m2 = getLHopitalModelMeta('two-step-quartic');
    const m3 = getLHopitalModelMeta('exp-over-poly');
    const m4 = getLHopitalModelMeta('invalid-trap');

    expect(m1.isLHopitalApplicable).toBe(true);
    expect(m1.expectedLimit).toBe(1);

    expect(m2.isLHopitalApplicable).toBe(true);
    expect(m2.expectedLimit).toBe(0.5);

    expect(m3.isLHopitalApplicable).toBe(true);
    expect(m3.expectedLimit).toBe('inf');

    expect(m4.isLHopitalApplicable).toBe(false);
    expect(m4.expectedLimit).toBe(1.0);
  });

  describe('Model 1: Temel 0/0 Belirsizliği lim(x→0) sin(x)/x', () => {
    it('fonksiyon değerlerini ve 1. türev limitini tam hesaplar', () => {
      const atZero = evaluateLHopitalFunctions('sine-over-x', 0);
      expect(atZero.fx).toBe(0);
      expect(atZero.gx).toBe(0);
      expect(atZero.fPrime).toBe(1);
      expect(atZero.gPrime).toBe(1);

      const steps = getLHopitalSteps('sine-over-x');
      expect(steps).toHaveLength(2);
      expect(steps[0]!.indeterminateType).toBe('0/0');
      expect(steps[1]!.indeterminateType).toBe('determinate-not-applicable');

      const res = evaluateLHopital('sine-over-x', -3, 3);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.finalLimit).toBe(1);
      expect(res.value.isApplicable).toBe(true);

      // Numerical quotient approaches 1 from both sides
      const rightClose = res.value.rightApproaches.find((a: { delta: number }) => a.delta === 0.001);
      expect(rightClose).toBeDefined();
      expect(rightClose!.quotientVal).toBeCloseTo(1.0, 5);
    });
  });

  describe('Model 2: İki Adımlı 0/0 Belirsizliği lim(x→0) (1 - cos x)/x²', () => {
    it('ardışık 2 L\'Hôpital adımıyla limitin 1/2 olduğunu kanıtlar', () => {
      const steps = getLHopitalSteps('two-step-quartic');
      expect(steps).toHaveLength(3);

      // Step 0: (1 - cos 0)/0^2 = 0/0
      expect(steps[0]!.indeterminateType).toBe('0/0');

      // Step 1: sin(0)/(2*0) = 0/0 (still indeterminate!)
      expect(steps[1]!.indeterminateType).toBe('0/0');

      // Step 2: cos(0)/2 = 1/2 = 0.5 (determinate!)
      expect(steps[2]!.indeterminateType).toBe('determinate-not-applicable');
      expect(steps[2]!.numeratorValAtLimit).toBe(1);
      expect(steps[2]!.denominatorValAtLimit).toBe(2);

      const res = evaluateLHopital('two-step-quartic', -2, 2);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.finalLimit).toBe(0.5);

      // Approaching values near zero
      const closeApproach = res.value.rightApproaches.find((a: { delta: number }) => a.delta === 0.001);
      expect(closeApproach!.quotientVal).toBeCloseTo(0.5, 4);
    });
  });

  describe('Model 3: ∞/∞ Üstel Büyüme Üstünlüğü lim(x→∞) eˣ / x²', () => {
    it('üstel fonksiyonun polinomu ezdiğini ve limitin sonsuz olduğunu gösterir', () => {
      const steps = getLHopitalSteps('exp-over-poly');
      expect(steps).toHaveLength(3);

      expect(steps[0]!.indeterminateType).toBe('inf/inf');
      expect(steps[1]!.indeterminateType).toBe('inf/inf');
      expect(steps[2]!.indeterminateType).toBe('determinate-not-applicable');
      expect(steps[2]!.denominatorValAtLimit).toBe(2);

      const res = evaluateLHopital('exp-over-poly', 1, 6);
      expect(res.ok).toBe(true);
      if (!res.ok) return;
      expect(res.value.finalLimit).toBe('inf');
    });
  });

  describe('Model 4: Kritik Tuzak (Belirsizlik Olmayan Durum) lim(x→0) (x + 1)/(2x + 1)', () => {
    it('belirsizlik olmadığını ve L\'Hôpital uygulanmasının reddedildiğini doğrular', () => {
      const steps = getLHopitalSteps('invalid-trap');
      expect(steps).toHaveLength(1);
      expect(steps[0]!.indeterminateType).toBe('determinate-not-applicable');
      expect(steps[0]!.numeratorValAtLimit).toBe(1);
      expect(steps[0]!.denominatorValAtLimit).toBe(1);

      const res = evaluateLHopital('invalid-trap', -0.5, 1.5);
      expect(res.ok).toBe(true);
      if (!res.ok) return;

      expect(res.value.isApplicable).toBe(false);
      expect(res.value.finalLimit).toBe(1.0);
    });
  });

  describe('Hata Yönetimi ve Sınır Koşulları', () => {
    it('domainMin >= domainMax olduğunda DOMAIN hatası döndürür', () => {
      const res = evaluateLHopital('sine-over-x', 5, 2);
      expect(res.ok).toBe(false);
      if (!res.ok) {
        expect(res.issues[0]?.code).toBe('DOMAIN');
      }
    });
  });

  describe('Yapay Zekâ ve Sayısal Kararlılık Köprüsü: Log-Sum-Exp & Softmax', () => {
    it('büyük logitlerde naive Softmax NaN verirken LogSumExp kararlılık sağlar', () => {
      const extremeLogits = [1000, 1001, 1002];
      const sim = simulateLogSumExpStability(extremeLogits);
      expect(sim.ok).toBe(true);
      if (!sim.ok) return;

      const { naiveHasNaNOrInf, stableProbs } = sim.value;

      // Naive computation fails with NaN / Inf
      expect(naiveHasNaNOrInf).toBe(true);

      // Stable computation succeeds
      expect(stableProbs).toHaveLength(3);
      for (const p of stableProbs) {
        expect(Number.isFinite(p)).toBe(true);
        expect(p).toBeGreaterThan(0);
        expect(p).toBeLessThanOrEqual(1);
      }

      // Sum of probabilities is 1.0
      const sumP = stableProbs.reduce((a: number, b: number) => a + b, 0);
      expect(sumP).toBeCloseTo(1.0, 6);

      // Largest logit (1002) gets highest probability
      expect(stableProbs[2]!).toBeGreaterThan(stableProbs[1]!);
      expect(stableProbs[1]!).toBeGreaterThan(stableProbs[0]!);
    });

    it('boş girdi durumunda DOMAIN hatası döndürür', () => {
      const empty = simulateLogSumExpStability([]);
      expect(empty.ok).toBe(false);
    });
  });
});
