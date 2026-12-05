/**
 * Math Core for Thomas' Calculus 13e Section 4.5:
 * Indeterminate Forms and L'Hôpital's Rule (pp. 258–266)
 *
 * Mathematical Invariants:
 * 1. Theorem 6 (L'Hôpital's Rule - First Form 0/0):
 *    Suppose f(a) = g(a) = 0, that f and g are differentiable on an open interval I containing a,
 *    and that g'(x) != 0 on I if x != a. Then:
 *      lim_{x -> a} [f(x) / g(x)] = lim_{x -> a} [f'(x) / g'(x)]
 *    if the limit on the right exists (or is +/- infinity).
 * 2. Extended Form: Indeterminate quotient +/- infinity / +/- infinity.
 * 3. Sequential Applications: If f'(x)/g'(x) is still 0/0 or inf/inf, differentiate again until determinate.
 * 4. Cauchy Mean Value Theorem Proof:
 *    [f(x) - f(a)] / [g(x) - g(a)] = f'(c) / g'(c) for c between a and x.
 *    As x -> a, c -> a, proving the theorem rigorously.
 * 5. Invalid Application Trap:
 *    If f(a)/g(a) is not indeterminate (e.g. 1/1), applying L'Hôpital yields incorrect limits.
 * 6. AI & Numerical Stability Bridge:
 *    Log-Sum-Exp trick in Deep Learning (Softmax & Cross-Entropy) to eliminate
 *    catastrophic 0/0 underflow and inf/inf overflow.
 */

import type { MathResult } from './index';

export type LHopitalModelId =
  | 'sine-over-x'
  | 'two-step-quartic'
  | 'exp-over-poly'
  | 'invalid-trap';

export type IndeterminateType = '0/0' | 'inf/inf' | 'determinate-not-applicable';

export type LHopitalStep = Readonly<{
  order: number;
  numeratorExprLatex: string;
  denominatorExprLatex: string;
  numeratorValAtLimit: number | 'inf';
  denominatorValAtLimit: number | 'inf';
  indeterminateType: IndeterminateType;
  stepExplanationTr: string;
  stepExplanationEn: string;
}>;

export type LHopitalModelMeta = Readonly<{
  id: LHopitalModelId;
  nameTr: string;
  nameEn: string;
  limitExpressionLatex: string;
  limitPoint: number | 'inf';
  isLHopitalApplicable: boolean;
  expectedLimit: number | 'inf';
  defaultDomainMin: number;
  defaultDomainMax: number;
  yMin: number;
  yMax: number;
  step: number;
}>;

export const LHOPITAL_MODELS: readonly LHopitalModelMeta[] = [
  {
    id: 'sine-over-x',
    nameTr: 'Temel 0/0: lim(x→0) sin(x) / x',
    nameEn: 'Fundamental 0/0: lim(x→0) sin(x) / x',
    limitExpressionLatex: '\\lim_{x \\to 0} \\frac{\\sin x}{x}',
    limitPoint: 0,
    isLHopitalApplicable: true,
    expectedLimit: 1,
    defaultDomainMin: -4.0,
    defaultDomainMax: 4.0,
    yMin: -0.5,
    yMax: 1.5,
    step: 0.05,
  },
  {
    id: 'two-step-quartic',
    nameTr: 'İki Adımlı 0/0: lim(x→0) (1 - cos x) / x²',
    nameEn: 'Two-Step 0/0: lim(x→0) (1 - cos x) / x²',
    limitExpressionLatex: '\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}',
    limitPoint: 0,
    isLHopitalApplicable: true,
    expectedLimit: 0.5,
    defaultDomainMin: -3.5,
    defaultDomainMax: 3.5,
    yMin: -0.2,
    yMax: 1.2,
    step: 0.05,
  },
  {
    id: 'exp-over-poly',
    nameTr: '∞/∞ Büyüme Üstünlüğü: lim(x→∞) eˣ / x²',
    nameEn: '∞/∞ Exponential Dominance: lim(x→∞) eˣ / x²',
    limitExpressionLatex: '\\lim_{x \\to \\infty} \\frac{e^x}{x^2}',
    limitPoint: 'inf',
    isLHopitalApplicable: true,
    expectedLimit: 'inf',
    defaultDomainMin: 0.5,
    defaultDomainMax: 6.0,
    yMin: 0,
    yMax: 20,
    step: 0.05,
  },
  {
    id: 'invalid-trap',
    nameTr: 'Kritik Tuzak (Belirsizlik Yok): lim(x→0) (x + 1) / (2x + 1)',
    nameEn: 'Critical Pitfall (No Indeterminacy): lim(x→0) (x + 1) / (2x + 1)',
    limitExpressionLatex: '\\lim_{x \\to 0} \\frac{x + 1}{2x + 1}',
    limitPoint: 0,
    isLHopitalApplicable: false,
    expectedLimit: 1.0,
    defaultDomainMin: -0.4,
    defaultDomainMax: 2.0,
    yMin: 0,
    yMax: 2.0,
    step: 0.05,
  },
];

export function getLHopitalModelMeta(modelId: LHopitalModelId): LHopitalModelMeta {
  const found = LHOPITAL_MODELS.find((m) => m.id === modelId);
  if (!found) throw new Error(`Unknown L'Hopital model: ${modelId}`);
  return found;
}

export type Point2D = Readonly<{ x: number; y: number }>;

export type LHopitalApproachingValue = Readonly<{
  delta: number;
  x: number;
  numeratorVal: number;
  denominatorVal: number;
  quotientVal: number;
}>;

export type LHopitalEvaluationResult = Readonly<{
  modelId: LHopitalModelId;
  limitPoint: number | 'inf';
  isApplicable: boolean;
  finalLimit: number | 'inf';
  steps: readonly LHopitalStep[];
  leftApproaches: readonly LHopitalApproachingValue[];
  rightApproaches: readonly LHopitalApproachingValue[];
  numeratorCurve: readonly Point2D[];
  denominatorCurve: readonly Point2D[];
  quotientCurve: readonly Point2D[];
  summaryTr: string;
  summaryEn: string;
}>;

/**
 * Evaluates numerator and denominator and derivatives for each model at point x.
 */
export function evaluateLHopitalFunctions(
  modelId: LHopitalModelId,
  x: number
): {
  fx: number;
  gx: number;
  fPrime: number;
  gPrime: number;
  fDoublePrime: number;
  gDoublePrime: number;
} {
  switch (modelId) {
    case 'sine-over-x': {
      const fx = Math.sin(x);
      const gx = x;
      const fPrime = Math.cos(x);
      const gPrime = 1;
      const fDoublePrime = -Math.sin(x);
      const gDoublePrime = 0;
      return { fx, gx, fPrime, gPrime, fDoublePrime, gDoublePrime };
    }
    case 'two-step-quartic': {
      const fx = 1 - Math.cos(x);
      const gx = x * x;
      const fPrime = Math.sin(x);
      const gPrime = 2 * x;
      const fDoublePrime = Math.cos(x);
      const gDoublePrime = 2;
      return { fx, gx, fPrime, gPrime, fDoublePrime, gDoublePrime };
    }
    case 'exp-over-poly': {
      const fx = Math.exp(x);
      const gx = x * x;
      const fPrime = Math.exp(x);
      const gPrime = 2 * x;
      const fDoublePrime = Math.exp(x);
      const gDoublePrime = 2;
      return { fx, gx, fPrime, gPrime, fDoublePrime, gDoublePrime };
    }
    case 'invalid-trap': {
      const fx = x + 1;
      const gx = 2 * x + 1;
      const fPrime = 1;
      const gPrime = 2;
      const fDoublePrime = 0;
      const gDoublePrime = 0;
      return { fx, gx, fPrime, gPrime, fDoublePrime, gDoublePrime };
    }
  }
}

/**
 * Builds analytical step trail for L'Hopital rule application.
 */
export function getLHopitalSteps(modelId: LHopitalModelId): readonly LHopitalStep[] {
  switch (modelId) {
    case 'sine-over-x':
      return [
        {
          order: 0,
          numeratorExprLatex: '\\sin x',
          denominatorExprLatex: 'x',
          numeratorValAtLimit: 0,
          denominatorValAtLimit: 0,
          indeterminateType: '0/0',
          stepExplanationTr: 'x = 0 koyulduğunda sin(0)/0 = 0/0 belirsizliği oluşur. L\'Hôpital uygulanabilir.',
          stepExplanationEn: 'Substituting x = 0 yields sin(0)/0 = 0/0. L\'Hôpital\'s Rule applies.',
        },
        {
          order: 1,
          numeratorExprLatex: '(\\sin x)\' = \\cos x',
          denominatorExprLatex: '(x)\' = 1',
          numeratorValAtLimit: 1,
          denominatorValAtLimit: 1,
          indeterminateType: 'determinate-not-applicable',
          stepExplanationTr: 'Türevler alındığında lim cos(x)/1 = cos(0)/1 = 1 bulunur. Belirsizlik çözüldü.',
          stepExplanationEn: 'Differentiating yields lim cos(x)/1 = cos(0)/1 = 1. Indeterminacy resolved.',
        },
      ];
    case 'two-step-quartic':
      return [
        {
          order: 0,
          numeratorExprLatex: '1 - \\cos x',
          denominatorExprLatex: 'x^2',
          numeratorValAtLimit: 0,
          denominatorValAtLimit: 0,
          indeterminateType: '0/0',
          stepExplanationTr: 'x = 0 için (1 - cos 0)/0² = (1 - 1)/0 = 0/0 belirsizliği oluşur.',
          stepExplanationEn: 'At x = 0, (1 - cos 0)/0² = 0/0 indeterminate form is detected.',
        },
        {
          order: 1,
          numeratorExprLatex: '\\sin x',
          denominatorExprLatex: '2x',
          numeratorValAtLimit: 0,
          denominatorValAtLimit: 0,
          indeterminateType: '0/0',
          stepExplanationTr: '1. türevler oranı sin(x)/(2x) hâlâ 0/0 belirsizliğidir! Kural 2. kez uygulanır.',
          stepExplanationEn: 'First derivative ratio sin(x)/(2x) is still 0/0! Apply L\'Hôpital a second time.',
        },
        {
          order: 2,
          numeratorExprLatex: '\\cos x',
          denominatorExprLatex: '2',
          numeratorValAtLimit: 1,
          denominatorValAtLimit: 2,
          indeterminateType: 'determinate-not-applicable',
          stepExplanationTr: '2. türevler oranı cos(0)/2 = 1/2 = 0.5 değerine ulaşır. Limit belirlendi.',
          stepExplanationEn: 'Second derivative ratio yields cos(0)/2 = 1/2 = 0.5. Limit successfully determined.',
        },
      ];
    case 'exp-over-poly':
      return [
        {
          order: 0,
          numeratorExprLatex: 'e^x',
          denominatorExprLatex: 'x^2',
          numeratorValAtLimit: 'inf',
          denominatorValAtLimit: 'inf',
          indeterminateType: 'inf/inf',
          stepExplanationTr: 'x → ∞ iken e^∞ / ∞² = ∞/∞ belirsizliği oluşur.',
          stepExplanationEn: 'As x -> inf, e^inf / inf^2 yields inf/inf indeterminate form.',
        },
        {
          order: 1,
          numeratorExprLatex: 'e^x',
          denominatorExprLatex: '2x',
          numeratorValAtLimit: 'inf',
          denominatorValAtLimit: 'inf',
          indeterminateType: 'inf/inf',
          stepExplanationTr: '1. türevler oranı e^x / (2x) hâlâ ∞/∞ belirsizliğidir. 2. türeve geçilir.',
          stepExplanationEn: 'First derivative ratio e^x / (2x) is still inf/inf. Apply L\'Hôpital again.',
        },
        {
          order: 2,
          numeratorExprLatex: 'e^x',
          denominatorExprLatex: '2',
          numeratorValAtLimit: 'inf',
          denominatorValAtLimit: 2,
          indeterminateType: 'determinate-not-applicable',
          stepExplanationTr: '2. türevler oranı lim e^x / 2 = ∞ olur. Üstel fonksiyon polinomu asimptotik olarak ezer.',
          stepExplanationEn: 'Second derivative ratio lim e^x / 2 = inf. Exponential strictly dominates polynomial.',
        },
      ];
    case 'invalid-trap':
      return [
        {
          order: 0,
          numeratorExprLatex: 'x + 1',
          denominatorExprLatex: '2x + 1',
          numeratorValAtLimit: 1,
          denominatorValAtLimit: 1,
          indeterminateType: 'determinate-not-applicable',
          stepExplanationTr: 'DİKKAT! x = 0 koyulduğunda (0+1)/(0+1) = 1/1 = 1 bulunur. Belirsizlik YOKTUR! L\'Hôpital UYGULANAMAZ.',
          stepExplanationEn: 'WARNING! Direct substitution at x = 0 yields 1/1 = 1. NO indeterminacy! L\'Hôpital DOES NOT APPLY.',
        },
      ];
  }
}

/**
 * Full L'Hôpital Evaluation with numerical quotient samples and curve coordinates.
 */
export function evaluateLHopital(
  modelId: LHopitalModelId,
  domainMin?: number,
  domainMax?: number
): MathResult<LHopitalEvaluationResult> {
  const meta = getLHopitalModelMeta(modelId);
  const dMin = domainMin ?? meta.defaultDomainMin;
  const dMax = domainMax ?? meta.defaultDomainMax;

  if (dMin >= dMax) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'lhopital.invalidDomain',
          details: { domainMin: dMin, domainMax: dMax },
        },
      ],
    };
  }

  const steps = getLHopitalSteps(modelId);

  // Numerical approaches around limit point (delta = 0.1, 0.01, 0.001, 0.0001)
  const leftApproaches: LHopitalApproachingValue[] = [];
  const rightApproaches: LHopitalApproachingValue[] = [];
  const deltas = [0.1, 0.05, 0.01, 0.001];

  const centerPoint = meta.limitPoint === 'inf' ? 5.0 : meta.limitPoint;

  for (const delta of deltas) {
    // Left approach
    const xLeft = centerPoint - delta;
    const { fx: fL, gx: gL } = evaluateLHopitalFunctions(modelId, xLeft);
    const qL = Math.abs(gL) < 1e-12 ? (fL >= 0 ? Infinity : -Infinity) : fL / gL;
    leftApproaches.push({
      delta,
      x: xLeft,
      numeratorVal: fL,
      denominatorVal: gL,
      quotientVal: qL,
    });

    // Right approach
    const xRight = centerPoint + delta;
    const { fx: fR, gx: gR } = evaluateLHopitalFunctions(modelId, xRight);
    const qR = Math.abs(gR) < 1e-12 ? (fR >= 0 ? Infinity : -Infinity) : fR / gR;
    rightApproaches.push({
      delta,
      x: xRight,
      numeratorVal: fR,
      denominatorVal: gR,
      quotientVal: qR,
    });
  }

  // Sample curves for SVG
  const sampleCount = 80;
  const stepSize = (dMax - dMin) / sampleCount;
  const numeratorCurve: Point2D[] = [];
  const denominatorCurve: Point2D[] = [];
  const quotientCurve: Point2D[] = [];

  for (let i = 0; i <= sampleCount; i++) {
    const x = dMin + i * stepSize;
    const { fx, gx } = evaluateLHopitalFunctions(modelId, x);
    numeratorCurve.push({ x, y: fx });
    denominatorCurve.push({ x, y: gx });

    let q = 0;
    if (Math.abs(gx) < 1e-6) {
      // Removable singularity: use expected limit
      q = meta.expectedLimit === 'inf' ? 25 : meta.expectedLimit;
    } else {
      q = fx / gx;
    }
    // Clamp extreme quotient spikes for smooth visualization
    const clampedQ = Math.max(-10, Math.min(25, q));
    quotientCurve.push({ x, y: clampedQ });
  }

  const summaryTr = meta.isLHopitalApplicable
    ? `${meta.nameTr} için L'Hôpital Kuralı ${steps.length - 1} türev adımıyla uygulanarak limit = ${meta.expectedLimit} olarak belirlendi.`
    : `${meta.nameTr}: x=0 noktasında doğrudan yerine koyma 1 sonucunu verir; belirsizlik olmadığından L'Hôpital uygulanamaz.`;

  const summaryEn = meta.isLHopitalApplicable
    ? `For ${meta.nameEn}, L'Hôpital's Rule successfully resolves the limit to ${meta.expectedLimit} in ${steps.length - 1} derivative step(s).`
    : `For ${meta.nameEn}, direct substitution yields 1.0; since there is no indeterminate form, L'Hôpital's Rule does not apply.`;

  return {
    ok: true,
    value: {
      modelId,
      limitPoint: meta.limitPoint,
      isApplicable: meta.isLHopitalApplicable,
      finalLimit: meta.expectedLimit,
      steps,
      leftApproaches,
      rightApproaches,
      numeratorCurve,
      denominatorCurve,
      quotientCurve,
      summaryTr,
      summaryEn,
    },
    issues: [],
  };
}

/**
 * AI & Deep Learning Bridge: Softmax & Log-Sum-Exp (LSE) Numerical Stability.
 *
 * In naive Softmax:
 *   P(i) = exp(z_i) / sum_j exp(z_j)
 * If logits z = [1000, 1001, 1002], exp(1002) overflows float64 to Infinity,
 * creating an inf/inf indeterminate form that produces NaN (loss collapse).
 * If logits z = [-1000, -1001, -1002], exp(-1000) underflows to 0.0,
 * creating a 0/0 indeterminate form that produces division-by-zero NaN.
 *
 * Log-Sum-Exp Trick (Curvature & Limit Stability):
 *   Let M = max_j z_j.
 *   exp(z_i) / sum_j exp(z_j) = exp(z_i - M) / sum_j exp(z_j - M)
 *   Max exponent is 0 (exp(0) = 1.0), guaranteeing NO overflow and NO division-by-zero!
 */
export type LogSumExpSimulationResult = Readonly<{
  rawLogits: readonly number[];
  maxLogit: number;
  naiveExps: readonly number[];
  naiveSum: number;
  naiveProbs: readonly number[];
  naiveHasNaNOrInf: boolean;
  shiftedLogits: readonly number[];
  stableExps: readonly number[];
  stableSum: number;
  stableProbs: readonly number[];
  explanationTr: string;
  explanationEn: string;
}>;

export function simulateLogSumExpStability(
  logits: readonly number[]
): MathResult<LogSumExpSimulationResult> {
  if (logits.length === 0) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'lhopital.emptyLogits',
          details: {},
        },
      ],
    };
  }

  // 1. Naive Softmax computation
  const naiveExps = logits.map((z) => Math.exp(z));
  const naiveSum = naiveExps.reduce((acc, v) => acc + v, 0);
  const naiveProbs = naiveExps.map((val) => (naiveSum === 0 || !Number.isFinite(naiveSum) ? NaN : val / naiveSum));
  const naiveHasNaNOrInf = naiveProbs.some((p) => !Number.isFinite(p));

  // 2. Stable Softmax (Log-Sum-Exp trick)
  const maxLogit = Math.max(...logits);
  const shiftedLogits = logits.map((z) => z - maxLogit);
  const stableExps = shiftedLogits.map((z) => Math.exp(z));
  const stableSum = stableExps.reduce((acc, v) => acc + v, 0);
  const stableProbs = stableExps.map((val) => val / stableSum);

  const explanationTr = naiveHasNaNOrInf
    ? `Büyük logit değerleri [${logits.join(', ')}] hesaplandığında eᶻ overflow (sonsuz) veya underflow (sıfır) oluşturarak ∞/∞ veya 0/0 belirsizliğine ve NaN hatasına yol açar. Log-Sum-Exp kaydırması (M = max(z) = ${maxLogit}) logitleri [${shiftedLogits.join(', ')}] aralığına çekerek pay ve paydayı tam sayısal kararlılıkla hesaplar.`
    : `Log-Sum-Exp tekniği (M = ${maxLogit}) üstel büyüme hızını kontrol altında tutarak olası ∞/∞ veya 0/0 belirsizliklerini matematiksel olarak sıfırlar.`;

  const explanationEn = naiveHasNaNOrInf
    ? `When raw logits [${logits.join(', ')}] are exponentiated, e^z overflows to infinity or underflows to zero, triggering an inf/inf or 0/0 indeterminate form that yields catastrophic NaN. The Log-Sum-Exp trick shifts logits by M = max(z) = ${maxLogit} to [${shiftedLogits.join(', ')}], guaranteeing flawless numerical stability.`
    : `The Log-Sum-Exp trick (M = ${maxLogit}) anchors exponential growth, algebraically eliminating potential inf/inf or 0/0 indeterminate forms.`;

  return {
    ok: true,
    value: {
      rawLogits: logits,
      maxLogit,
      naiveExps,
      naiveSum,
      naiveProbs,
      naiveHasNaNOrInf,
      shiftedLogits,
      stableExps,
      stableSum,
      stableProbs,
      explanationTr,
      explanationEn,
    },
    issues: [],
  };
}
