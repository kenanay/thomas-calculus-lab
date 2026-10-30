/**
 * Thomas' Calculus 13e Chapter 2.3
 * The Precise Definition of a Limit (Bir Limitin Kesin Tanımı)
 *
 * Core mathematical engine for:
 * - Formal epsilon-delta definition:
 *   For every epsilon > 0, there exists delta > 0 such that:
 *   0 < |x - c| < delta => |f(x) - L| < epsilon
 * - Epsilon-corridor (horizontal band [L - eps, L + eps])
 * - Delta-tunnel (vertical band [c - delta, c + delta])
 * - Asymmetric delta resolution: delta = min(delta_left, delta_right)
 * - Negative proof / Counter-examples where no delta can satisfy epsilon
 * - Scientific computing & AI connection: Numerical tolerance (atol, rtol)
 *   and adversarial perturbation tolerance (epsilon-ball robustness)
 */

import type {Point2D} from './index';

export type PreciseLimitModelId =
  | 'linear-proof'
  | 'sqrt-asymmetric'
  | 'rational-hyperbola'
  | 'step-jump-discontinuity';

export type PreciseLimitModelInfo = Readonly<{
  id: PreciseLimitModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  c: number;
  L: number;
  defaultEpsilon: number;
  defaultDelta: number;
  hasLimit: boolean;
  xRange: readonly [number, number];
  yRange: readonly [number, number];
  fn: (x: number) => number | null;
  calculateMaxDelta: (epsilon: number) => number | null;
  calculateLeftRightDeltas?: (epsilon: number) => {leftDelta: number; rightDelta: number} | null;
}>;

export const PRECISE_LIMIT_CATALOG: Readonly<Record<PreciseLimitModelId, PreciseLimitModelInfo>> = {
  'linear-proof': {
    id: 'linear-proof',
    nameTr: 'Lineer İspat Modeli: f(x) = 2x - 1 (x → 4, L = 7)',
    nameEn: 'Linear Proof Model: f(x) = 2x - 1 (x → 4, L = 7)',
    formulaLatex: 'f(x) = 2x - 1, \\quad c = 4, \\quad L = 7',
    c: 4.0,
    L: 7.0,
    defaultEpsilon: 1.0,
    defaultDelta: 0.5,
    hasLimit: true,
    xRange: [1.0, 7.0],
    yRange: [1.0, 13.0],
    fn: (x: number) => 2 * x - 1,
    calculateMaxDelta: (epsilon: number) => (epsilon > 0 ? epsilon / 2 : 0),
    calculateLeftRightDeltas: (epsilon: number) => {
      const d = epsilon / 2;
      return {leftDelta: d, rightDelta: d};
    }
  },
  'sqrt-asymmetric': {
    id: 'sqrt-asymmetric',
    nameTr: 'Asimetrik Karekök (Thomas s. 79): f(x) = √x (x → 4, L = 2)',
    nameEn: 'Asymmetric Square Root (Thomas p. 79): f(x) = √x (x → 4, L = 2)',
    formulaLatex: 'f(x) = \\sqrt{x}, \\quad c = 4, \\quad L = 2',
    c: 4.0,
    L: 2.0,
    defaultEpsilon: 0.5,
    defaultDelta: 1.75, // min(1.75, 2.25) = 1.75
    hasLimit: true,
    xRange: [0.0, 9.0],
    yRange: [0.0, 3.2],
    fn: (x: number) => (x < 0 ? null : Math.sqrt(x)),
    calculateMaxDelta: (epsilon: number) => {
      if (epsilon <= 0) return 0;
      if (epsilon >= 2.0) {
        // sqrt(x) >= 0 is always within (2 - eps, 2 + eps) on the left
        const rightDelta = Math.pow(2 + epsilon, 2) - 4;
        return Math.min(4.0, rightDelta);
      }
      const leftDelta = 4 - Math.pow(2 - epsilon, 2);
      const rightDelta = Math.pow(2 + epsilon, 2) - 4;
      return Math.min(leftDelta, rightDelta);
    },
    calculateLeftRightDeltas: (epsilon: number) => {
      if (epsilon <= 0) return {leftDelta: 0, rightDelta: 0};
      const leftDelta = epsilon >= 2.0 ? 4.0 : 4 - Math.pow(2 - epsilon, 2);
      const rightDelta = Math.pow(2 + epsilon, 2) - 4;
      return {leftDelta, rightDelta};
    }
  },
  'rational-hyperbola': {
    id: 'rational-hyperbola',
    nameTr: 'Rasyonel Hiperbol: f(x) = 1/x (x → 2, L = 0.5)',
    nameEn: 'Rational Hyperbola: f(x) = 1/x (x → 2, L = 0.5)',
    formulaLatex: 'f(x) = \\frac{1}{x}, \\quad c = 2, \\quad L = 0.5',
    c: 2.0,
    L: 0.5,
    defaultEpsilon: 0.1,
    defaultDelta: 0.3333,
    hasLimit: true,
    xRange: [0.6, 3.8],
    yRange: [0.1, 1.4],
    fn: (x: number) => (Math.abs(x) < 1e-12 ? null : 1 / x),
    calculateMaxDelta: (epsilon: number) => {
      if (epsilon <= 0) return 0;
      const safeEps = Math.min(epsilon, 0.49);
      const leftDelta = 2 - 1 / (0.5 + safeEps);
      const rightDelta = 1 / (0.5 - safeEps) - 2;
      return Math.min(leftDelta, rightDelta);
    },
    calculateLeftRightDeltas: (epsilon: number) => {
      if (epsilon <= 0) return {leftDelta: 0, rightDelta: 0};
      const safeEps = Math.min(epsilon, 0.49);
      const leftDelta = 2 - 1 / (0.5 + safeEps);
      const rightDelta = 1 / (0.5 - safeEps) - 2;
      return {leftDelta, rightDelta};
    }
  },
  'step-jump-discontinuity': {
    id: 'step-jump-discontinuity',
    nameTr: 'Limitsizlik Karşı-Örneği: Heaviside Basamağı (x → 0)',
    nameEn: 'Non-Existence Counter-Example: Heaviside Step (x → 0)',
    formulaLatex: 'f(x) = \\begin{cases} 1 & x > 0 \\\\ 0 & x \\le 0 \\end{cases}, \\quad c = 0, \\quad L = 1',
    c: 0.0,
    L: 1.0,
    defaultEpsilon: 0.4,
    defaultDelta: 0.5,
    hasLimit: false,
    xRange: [-2.0, 2.0],
    yRange: [-0.5, 1.5],
    fn: (x: number) => (x > 0 ? 1.0 : 0.0),
    calculateMaxDelta: () => null,
    calculateLeftRightDeltas: () => null
  }
};

export type EpsilonDeltaVerification = Readonly<{
  isSatisfied: boolean;
  status: 'safe' | 'violation' | 'no-limit';
  maxObservedError: number;
  maxAllowedEpsilon: number;
  testedDelta: number;
  optimalDelta: number | null;
  violatingPoints: readonly Point2D[];
  testedPointsCount: number;
  explanationTr: string;
  explanationEn: string;
}>;

/**
 * Checks whether all points in (c - delta, c + delta) except c stay strictly within (L - epsilon, L + epsilon).
 */
export function verifyEpsilonDeltaCondition(
  modelId: PreciseLimitModelId,
  epsilon: number,
  delta: number,
  probeCount: number = 80
): EpsilonDeltaVerification {
  const model = PRECISE_LIMIT_CATALOG[modelId];
  const optimalDelta = model.calculateMaxDelta(epsilon);

  if (!model.hasLimit) {
    const violatingPoints: Point2D[] = [];
    const step = delta / 10;
    for (let x = model.c - delta; x < model.c; x += step) {
      const y = model.fn(x);
      if (y !== null) violatingPoints.push({x, y});
    }

    return {
      isSatisfied: false,
      status: 'no-limit',
      maxObservedError: 1.0,
      maxAllowedEpsilon: epsilon,
      testedDelta: delta,
      optimalDelta: null,
      violatingPoints,
      testedPointsCount: probeCount,
      explanationTr: `Bu fonksiyonda x → 0 limiti mevcut DEĞİLDİR! Soldan yaklaşıldığında f(x) = 0 olup |0 - 1| = 1.0 > ε=${epsilon} ihlali kaçınılmazdır. Ne kadar küçük bir δ seçilirse seçilsin ε-koridoru sağlanamaz.`,
      explanationEn: `The limit does NOT exist as x → 0! Approaching from the left yields f(x) = 0 with error |0 - 1| = 1.0 > ε=${epsilon}. No matter how small δ is chosen, the ε-corridor cannot be satisfied.`
    };
  }

  let maxObservedError = 0;
  const violatingPoints: Point2D[] = [];
  const step = (2 * delta) / (probeCount + 1);

  for (let i = 1; i <= probeCount; i++) {
    const x = model.c - delta + i * step;
    if (Math.abs(x - model.c) < 1e-10) continue; // Skip x = c by definition!

    const y = model.fn(x);
    if (y === null || !Number.isFinite(y)) continue;

    const error = Math.abs(y - model.L);
    if (error > maxObservedError) {
      maxObservedError = error;
    }

    if (error >= epsilon - 1e-9) {
      violatingPoints.push({x, y});
    }
  }

  const isSatisfied = violatingPoints.length === 0 && maxObservedError < epsilon;
  const status: 'safe' | 'violation' = isSatisfied ? 'safe' : 'violation';

  const explanationTr = isSatisfied
    ? `BAŞARILI: δ = ${delta.toFixed(4)} komşuluğundaki tüm x değerleri için |f(x) - ${model.L}| = ${maxObservedError.toFixed(4)} < ε=${epsilon.toFixed(4)} sağlanmaktadır. Bu model için izin verilen en büyük teorik δ ≈ ${optimalDelta?.toFixed(4) ?? 'yok'}.`
    : `İHLAL: δ = ${delta.toFixed(4)} aralığı çok geniştir! ${violatingPoints.length} test noktasında f(x) değeri ε-koridorunun dışına taşmıştır (maksimum hata: ${maxObservedError.toFixed(4)} ≥ ε=${epsilon.toFixed(4)}). Güvenli limit için δ ≤ ${optimalDelta?.toFixed(4) ?? 'yok'} seçilmelidir.`;

  const explanationEn = isSatisfied
    ? `SUCCESS: For all x in (c - δ, c + δ), |f(x) - ${model.L}| = ${maxObservedError.toFixed(4)} < ε=${epsilon.toFixed(4)}. Optimal theoretical δ ≈ ${optimalDelta?.toFixed(4) ?? 'none'}.`
    : `VIOLATION: δ = ${delta.toFixed(4)} is too wide! ${violatingPoints.length} probed points breached the ε-corridor (max error: ${maxObservedError.toFixed(4)} ≥ ε=${epsilon.toFixed(4)}). Must choose δ ≤ ${optimalDelta?.toFixed(4) ?? 'none'}.`;

  return {
    isSatisfied,
    status,
    maxObservedError,
    maxAllowedEpsilon: epsilon,
    testedDelta: delta,
    optimalDelta,
    violatingPoints,
    testedPointsCount: probeCount,
    explanationTr,
    explanationEn
  };
}

/**
 * Samples curve points and bounding geometry for SVG graphing.
 */
export function samplePreciseLimitPoints(
  modelId: PreciseLimitModelId,
  epsilon: number,
  delta: number,
  samples: number = 140
): Readonly<{
  curve: readonly Point2D[];
  cPoint: Point2D;
  epsilonCorridor: {
    yTop: number;
    yBottom: number;
  };
  deltaTunnel: {
    xLeft: number;
    xRight: number;
  };
  verification: EpsilonDeltaVerification;
}> {
  const model = PRECISE_LIMIT_CATALOG[modelId];
  const [xMin, xMax] = model.xRange;
  const step = (xMax - xMin) / (samples - 1);

  const curve: Point2D[] = [];

  for (let i = 0; i < samples; i++) {
    const x = xMin + i * step;
    const y = model.fn(x);
    if (y !== null && Number.isFinite(y)) {
      curve.push({x, y});
    }
  }

  const verification = verifyEpsilonDeltaCondition(modelId, epsilon, delta);

  return {
    curve,
    cPoint: {x: model.c, y: model.L},
    epsilonCorridor: {
      yTop: model.L + epsilon,
      yBottom: model.L - epsilon
    },
    deltaTunnel: {
      xLeft: model.c - delta,
      xRight: model.c + delta
    },
    verification
  };
}

export type AdversarialRobustnessResult = Readonly<{
  deltaPerturbation: number;
  epsilonTolerance: number;
  isRobust: boolean;
  worstCaseOutputShift: number;
  explanationTr: string;
  explanationEn: string;
}>;

/**
 * Evaluates epsilon-ball adversarial robustness for AI models:
 * If input noise ||x' - x||_inf <= delta, does model output stay within ||f(x') - f(x)||_inf < epsilon?
 */
export function evaluateAdversarialRobustness(
  modelId: PreciseLimitModelId,
  epsilonTolerance: number,
  deltaPerturbation: number
): AdversarialRobustnessResult {
  const verification = verifyEpsilonDeltaCondition(modelId, epsilonTolerance, deltaPerturbation, 100);

  const isRobust = verification.isSatisfied;
  const worstCaseOutputShift = verification.maxObservedError;

  const explanationTr = isRobust
    ? `MODEL KARARLI: Girdi uzayında yarıçapı δ = ${deltaPerturbation.toFixed(4)} olan hasmane gürültü (adversarial perturbation) uygulandığında dahi model çıktısındaki en kötü sapma ${worstCaseOutputShift.toFixed(4)} olup hedeflenen ε = ${epsilonTolerance.toFixed(4)} hata payının altındadır.`
    : `GÜVENSİZ / BOZULABİLİR: Girdi uzayında δ = ${deltaPerturbation.toFixed(4)} kadar küçük bir gürültü, çıktıda ${worstCaseOutputShift.toFixed(4)} büyüklüğünde bir sapmaya yol açarak ε = ${epsilonTolerance.toFixed(4)} güven sınırını aşmıştır! Model hasmane saldırılara (adversarial attacks) karşı savunmasızdır.`;

  const explanationEn = isRobust
    ? `MODEL ROBUST: Under adversarial input perturbation of radius δ = ${deltaPerturbation.toFixed(4)}, the worst-case output shift of ${worstCaseOutputShift.toFixed(4)} remains strictly within the ε = ${epsilonTolerance.toFixed(4)} tolerance.`
    : `VULNERABLE: An input perturbation of δ = ${deltaPerturbation.toFixed(4)} causes an output deviation of ${worstCaseOutputShift.toFixed(4)}, exceeding the ε = ${epsilonTolerance.toFixed(4)} tolerance! The model is susceptible to adversarial evasion attacks.`;

  return {
    deltaPerturbation,
    epsilonTolerance,
    isRobust,
    worstCaseOutputShift,
    explanationTr,
    explanationEn
  };
}
