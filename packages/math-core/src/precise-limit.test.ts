import {describe, expect, it} from 'vitest';
import {
  evaluateAdversarialRobustness,
  PRECISE_LIMIT_CATALOG,
  samplePreciseLimitPoints,
  verifyEpsilonDeltaCondition
} from './precise-limit';

describe('Thomas 2.3 Precise Definition of a Limit Math Core', () => {
  it('katalogtaki 4 modeli ve geçerli parametrelerini doğrular', () => {
    expect(PRECISE_LIMIT_CATALOG['linear-proof']).toBeDefined();
    expect(PRECISE_LIMIT_CATALOG['sqrt-asymmetric']).toBeDefined();
    expect(PRECISE_LIMIT_CATALOG['rational-hyperbola']).toBeDefined();
    expect(PRECISE_LIMIT_CATALOG['step-jump-discontinuity']).toBeDefined();

    expect(PRECISE_LIMIT_CATALOG['linear-proof'].L).toBe(7.0);
    expect(PRECISE_LIMIT_CATALOG['sqrt-asymmetric'].L).toBe(2.0);
    expect(PRECISE_LIMIT_CATALOG['rational-hyperbola'].L).toBe(0.5);
    expect(PRECISE_LIMIT_CATALOG['step-jump-discontinuity'].hasLimit).toBe(false);
  });

  it('lineer modelde her epsilon için delta = epsilon / 2 kuralını doğrular', () => {
    const eps = 1.0;
    const model = PRECISE_LIMIT_CATALOG['linear-proof'];
    const maxDelta = model.calculateMaxDelta(eps);
    expect(maxDelta).toBe(0.5);

    // With delta = 0.49 (safe)
    const safe = verifyEpsilonDeltaCondition('linear-proof', eps, 0.49);
    expect(safe.isSatisfied).toBe(true);
    expect(safe.status).toBe('safe');
    expect(safe.violatingPoints.length).toBe(0);

    // With delta = 0.7 (violation)
    const unsafe = verifyEpsilonDeltaCondition('linear-proof', eps, 0.7);
    expect(unsafe.isSatisfied).toBe(false);
    expect(unsafe.status).toBe('violation');
    expect(unsafe.violatingPoints.length).toBeGreaterThan(0);
  });

  it('asimetrik karekök modelinde sol ve sağ delta ayrımını ve min seçimini doğrular (Thomas s. 79)', () => {
    const eps = 0.5;
    const model = PRECISE_LIMIT_CATALOG['sqrt-asymmetric'];
    const deltas = model.calculateLeftRightDeltas!(eps)!;

    // (2 - 0.5)^2 = 2.25 => leftDelta = 4 - 2.25 = 1.75
    expect(deltas.leftDelta).toBeCloseTo(1.75, 4);
    // (2 + 0.5)^2 = 6.25 => rightDelta = 6.25 - 4 = 2.25
    expect(deltas.rightDelta).toBeCloseTo(2.25, 4);

    const optimalDelta = model.calculateMaxDelta(eps)!;
    expect(optimalDelta).toBeCloseTo(1.75, 4);

    // Test with delta = 1.70 (safe)
    const safe = verifyEpsilonDeltaCondition('sqrt-asymmetric', eps, 1.7);
    expect(safe.isSatisfied).toBe(true);
    expect(safe.status).toBe('safe');

    // Test with delta = 2.0 (unsafe on left side)
    const unsafe = verifyEpsilonDeltaCondition('sqrt-asymmetric', eps, 2.0);
    expect(unsafe.isSatisfied).toBe(false);
    expect(unsafe.status).toBe('violation');
  });

  it('rasyonel hiperbol modelinde 1/x asimetrik epsilon-delta aralığını doğrular', () => {
    const eps = 0.1;
    const model = PRECISE_LIMIT_CATALOG['rational-hyperbola'];
    const deltas = model.calculateLeftRightDeltas!(eps)!;

    // 1 / (0.5 + 0.1) = 1 / 0.6 = 1.6667 => leftDelta = 2 - 1.6667 = 0.3333
    expect(deltas.leftDelta).toBeCloseTo(0.3333, 3);
    // 1 / (0.5 - 0.1) = 1 / 0.4 = 2.5 => rightDelta = 2.5 - 2 = 0.5
    expect(deltas.rightDelta).toBeCloseTo(0.5, 3);

    const optimalDelta = model.calculateMaxDelta(eps)!;
    expect(optimalDelta).toBeCloseTo(0.3333, 3);
  });

  it('sıçramalı fonksiyonda (Heaviside) limitin var olmadığını ve hiçbir deltanın sağlanamayacağını kanıtlar', () => {
    const eps = 0.4;
    const result = verifyEpsilonDeltaCondition('step-jump-discontinuity', eps, 0.1);

    expect(result.isSatisfied).toBe(false);
    expect(result.status).toBe('no-limit');
    expect(result.optimalDelta).toBeNull();
    expect(result.explanationTr).toContain('DEĞİLDİR');
  });

  it('samplePreciseLimitPoints eğri, koridor ve tünel sınırlarını hatasız üretir', () => {
    const sampled = samplePreciseLimitPoints('linear-proof', 1.0, 0.5);

    expect(sampled.curve.length).toBeGreaterThan(50);
    expect(sampled.cPoint).toEqual({x: 4.0, y: 7.0});
    expect(sampled.epsilonCorridor.yTop).toBe(8.0);
    expect(sampled.epsilonCorridor.yBottom).toBe(6.0);
    expect(sampled.deltaTunnel.xLeft).toBe(3.5);
    expect(sampled.deltaTunnel.xRight).toBe(4.5);
    expect(sampled.verification.isSatisfied).toBe(true);
  });

  it('yapay zekâ adversarial robustness analizinde delta gürültü toleransını doğru değerlendirir', () => {
    // Linear proof with eps = 1.0, maxDelta = 0.5
    const robust = evaluateAdversarialRobustness('linear-proof', 1.0, 0.4);
    expect(robust.isRobust).toBe(true);
    expect(robust.explanationTr).toContain('MODEL KARARLI');

    const vulnerable = evaluateAdversarialRobustness('linear-proof', 1.0, 0.8);
    expect(vulnerable.isRobust).toBe(false);
    expect(vulnerable.explanationTr).toContain('GÜVENSİZ');
  });
});
