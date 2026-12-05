/**
 * Thomas' Calculus 13e - Section 10.1: Sequences
 * Pure TypeScript Mathematical Engine
 *
 * Implements:
 * - Infinite sequences {a_n}_{n=1}^∞ (explicit and recursive definitions)
 * - Formal ε - N convergence analysis: |a_n - L| < ε for all n ≥ N
 * - Theorem 2: The Sandwich (Squeeze) Theorem for Sequences (l_n ≤ a_n ≤ u_n)
 * - Theorem 5: Six Fundamental Sequence Limits (Thomas p. 578)
 * - Theorem 6: Monotonic Sequence Theorem (Bounded + Monotonic ⟹ Convergent)
 * - 4 Canonical Models:
 *   1. Compound Euler Sequence: a_n = (1 + x/n)^n → e^x (Theorem 5.5)
 *   2. Damped Cosine Squeeze Sequence: a_n = cos(k·n)/n → 0 (Theorem 2, Ex. 5)
 *   3. N-th Root of n Sequence: a_n = (c·n)^(1/n) → 1 (Theorem 5.2 & 5.3)
 *   4. Heron / Babylonian Recursive Square Root: a_{n+1} = 0.5*(a_n + S/a_n) → √S
 * - SVG visual geometry for discrete term dots, ε-corridor tube, threshold N marker, and squeeze envelopes
 *
 * Developer: Kenan AY
 */

export type SequenceModelId =
  | 'compound-euler'
  | 'squeeze-damped'
  | 'nth-root-n'
  | 'heron-recursive';

export type MonotonicityType =
  | 'strictly-increasing'
  | 'strictly-decreasing'
  | 'eventually-decreasing'
  | 'oscillating';

export interface SequenceTermPoint {
  n: number;
  an: number;
  errorFromLimit: number; // |a_n - L|
  withinEpsilon: boolean; // |a_n - L| < epsilon
  lowerEnvelope?: number;
  upperEnvelope?: number;
}

export interface SequenceModelDefinition {
  id: SequenceModelId;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  formulaLatex: string;
  limitLatex: string;
  theoremBadgeTr: string;
  theoremBadgeEn: string;
  defaultParam: number;
  defaultEpsilon: number;
  defaultMaxN: number;
  yDomain: [number, number];
  monotonicity: MonotonicityType;
  computeLimit: (param: number) => number;
  computeTerms: (maxN: number, param: number, epsilon: number) => SequenceTermPoint[];
  descriptionTr: string;
  descriptionEn: string;
}

export interface SequenceSimulationResult {
  model: SequenceModelDefinition;
  param: number;
  epsilon: number;
  maxN: number;
  limitL: number;
  thresholdN: number | null; // Smallest N in [1..500] where |a_n - L| < ε for all n >= N
  isBounded: boolean;
  lowerBound: number;
  upperBound: number;
  monotonicity: MonotonicityType;
  theorem6Applies: boolean;
  terms: SequenceTermPoint[];
  aiOptimizationAnalog: {
    recurrenceLatex: string;
    iterationBudgetN: number;
    rateClass: 'sublinear-O(1/n)' | 'quadratic-O(log-log(1/eps))';
    descriptionTr: string;
    descriptionEn: string;
  };
}

export interface SequenceVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  limitLinePy: number;
  epsUpperPy: number;
  epsLowerPy: number;
  thresholdNPx: number | null;
  termDots: {
    n: number;
    an: number;
    px: number;
    py: number;
    withinEpsilon: boolean;
  }[];
  lowerEnvelopePathD: string | null;
  upperEnvelopePathD: string | null;
}

export const SEQUENCE_MODELS: Record<SequenceModelId, SequenceModelDefinition> = {
  'compound-euler': {
    id: 'compound-euler',
    titleTr: 'Euler Bileşik Limit Dizisi (Thomas 10.1 Teorem 5.5)',
    titleEn: 'Compound Euler Limit Sequence (Thomas 10.1 Theorem 5.5)',
    categoryTr: 'Teorem 5 & 6 / Monoton Artan Yakınsama',
    categoryEn: 'Theorem 5 & 6 / Monotonic Increasing Convergence',
    formulaLatex: 'a_n = \\left(1 + \\frac{x}{n}\\right)^n',
    limitLatex: '\\lim_{n \\to \\infty} \\left(1 + \\frac{x}{n}\\right)^n = e^x',
    theoremBadgeTr: 'Teorem 5.5 & Teorem 6 (Monoton Sınırlı Dizi)',
    theoremBadgeEn: 'Theorem 5.5 & Theorem 6 (Bounded Monotonic Sequence)',
    defaultParam: 1.0, // x = 1.0 -> L = e ≈ 2.7183
    defaultEpsilon: 0.05,
    defaultMaxN: 35,
    yDomain: [1.5, 3.2],
    monotonicity: 'strictly-increasing',
    computeLimit: (x: number) => Math.exp(x),
    computeTerms: (maxN: number, x: number, epsilon: number) => {
      const L = Math.exp(x);
      const pts: SequenceTermPoint[] = [];
      for (let n = 1; n <= maxN; n++) {
        const an = Math.pow(1 + x / n, n);
        const err = Math.abs(an - L);
        pts.push({
          n,
          an: Math.round(an * 10000) / 10000,
          errorFromLimit: Math.round(err * 10000) / 10000,
          withinEpsilon: err < epsilon,
        });
      }
      return pts;
    },
    descriptionTr:
      'Thomas 10.1 Teorem 5(5): a_n = (1 + x/n)^n dizisi her x reel sayısı için e^x limitine yakınsar. x = 1.0 için dizi a₁ = 2.0 değerinden başlayarak monoton artar ve üstten e ≈ 2.7183 ile sınırlıdır; Teorem 6 uyarınca yakınsaklığı garantilidir.',
    descriptionEn:
      'Thomas 10.1 Theorem 5(5): The sequence a_n = (1 + x/n)^n converges to e^x for any real x. For x = 1.0, it starts at a₁ = 2.0, increases monotonically, and is bounded above by e ≈ 2.7183, guaranteeing convergence by Theorem 6.',
  },

  'squeeze-damped': {
    id: 'squeeze-damped',
    titleTr: 'Sıkıştırma (Sandwich) Teoremi: Sönümlü Kosinüs (Thomas 10.1 Örnek 5)',
    titleEn: 'Sandwich (Squeeze) Theorem: Damped Cosine (Thomas 10.1 Ex. 5)',
    categoryTr: 'Teorem 2 / Sıkıştırma Zarfları',
    categoryEn: 'Theorem 2 / Squeeze Envelopes',
    formulaLatex: 'a_n = \\frac{\\cos(k n)}{n}, \\quad -\\frac{1}{n} \\le a_n \\le \\frac{1}{n}',
    limitLatex: '\\lim_{n \\to \\infty} \\frac{\\cos(k n)}{n} = 0',
    theoremBadgeTr: 'Teorem 2 (Diziler İçin Sıkıştırma Teoremi)',
    theoremBadgeEn: 'Theorem 2 (Sandwich Theorem for Sequences)',
    defaultParam: 1.0, // frequency k = 1.0
    defaultEpsilon: 0.08,
    defaultMaxN: 35,
    yDomain: [-1.1, 1.1],
    monotonicity: 'oscillating',
    computeLimit: () => 0,
    computeTerms: (maxN: number, k: number, epsilon: number) => {
      const pts: SequenceTermPoint[] = [];
      for (let n = 1; n <= maxN; n++) {
        const an = Math.cos(k * n) / n;
        const env = 1 / n;
        const err = Math.abs(an);
        pts.push({
          n,
          an: Math.round(an * 10000) / 10000,
          errorFromLimit: Math.round(err * 10000) / 10000,
          withinEpsilon: err < epsilon,
          lowerEnvelope: Math.round(-env * 10000) / 10000,
          upperEnvelope: Math.round(env * 10000) / 10000,
        });
      }
      return pts;
    },
    descriptionTr:
      'Thomas 10.1 Örnek 5(a): cos(n) tek başına [-1, 1] arasında ıraksak salınım yapar; ancak n ile bölündüğünde -1/n ≤ cos(n)/n ≤ 1/n eşitsizliği sağlanır. Alt ve üst zarf dizileri 0 limitine gittiğinden Sıkıştırma Teoremi gereği a_n → 0 olur.',
    descriptionEn:
      'Thomas 10.1 Example 5(a): While cos(n) diverges by oscillation, dividing by n traps the terms between l_n = -1/n and u_n = +1/n. Since both bounding sequences converge to 0, the Sandwich Theorem forces a_n → 0.',
  },

  'nth-root-n': {
    id: 'nth-root-n',
    titleTr: 'n. Dereceden Kök Dizisi n^(1/n) (Thomas 10.1 Teorem 5.2)',
    titleEn: 'N-th Root Sequence n^(1/n) (Thomas 10.1 Theorem 5.2)',
    categoryTr: 'Teorem 4 & 5.2 / L’Hôpital ve Logaritmik Limit',
    categoryEn: 'Theorem 4 & 5.2 / L’Hôpital & Log Limit',
    formulaLatex: 'a_n = (c n)^{1/n} = \\exp\\left(\\frac{\\ln(c n)}{n}\\right)',
    limitLatex: '\\lim_{n \\to \\infty} (c n)^{1/n} = 1',
    theoremBadgeTr: 'Teorem 4 (L’Hôpital) & Teorem 5.2',
    theoremBadgeEn: 'Theorem 4 (L’Hôpital) & Theorem 5.2',
    defaultParam: 1.0, // c = 1.0 -> n^(1/n)
    defaultEpsilon: 0.12,
    defaultMaxN: 35,
    yDomain: [0.8, 1.8],
    monotonicity: 'eventually-decreasing',
    computeLimit: () => 1.0,
    computeTerms: (maxN: number, c: number, epsilon: number) => {
      const safeC = Math.max(0.1, c);
      const pts: SequenceTermPoint[] = [];
      for (let n = 1; n <= maxN; n++) {
        const an = Math.pow(safeC * n, 1 / n);
        const err = Math.abs(an - 1.0);
        pts.push({
          n,
          an: Math.round(an * 10000) / 10000,
          errorFromLimit: Math.round(err * 10000) / 10000,
          withinEpsilon: err < epsilon,
        });
      }
      return pts;
    },
    descriptionTr:
      'Thomas 10.1 Teorem 5(2): a_n = n^(1/n) dizisinde taban sonsuza giderken üs sıfıra gider (∞⁰ belirsizliği). ln(a_n) = (ln n)/n alınıp L’Hôpital Kuralı (Teorem 4) uygulandığında (1/n)/1 → 0 bulunur; dolayısıyla a_n → e⁰ = 1 olur. Dizi n = 3 noktasında zirve (3^(1/3) ≈ 1.4422) yaptıktan sonra monoton azalır.',
    descriptionEn:
      'Thomas 10.1 Theorem 5(2): In a_n = n^(1/n), taking the natural log gives ln(a_n) = (ln n)/n → 0 via L’Hôpital’s Rule (Theorem 4). By the Continuous Function Theorem (Theorem 3), a_n = exp((ln n)/n) → e⁰ = 1. It peaks at n = 3 (≈ 1.4422) and decreases monotonically for n ≥ 3.',
  },

  'heron-recursive': {
    id: 'heron-recursive',
    titleTr: 'Özyinelemeli Babil / Newton Karekök Dizisi (Thomas 10.1)',
    titleEn: 'Recursive Babylonian / Newton Square Root Sequence (Thomas 10.1)',
    categoryTr: 'Özyinelemeli Dizi / Kuadratik Yakınsama',
    categoryEn: 'Recursive Sequence / Quadratic Convergence',
    formulaLatex: 'a_1 = 2, \\quad a_{n+1} = \\frac{1}{2}\\left(a_n + \\frac{S}{a_n}\\right)',
    limitLatex: '\\lim_{n \\to \\infty} a_n = \\sqrt{S}',
    theoremBadgeTr: 'Özyinelemeli Sabit Nokta & Teorem 6',
    theoremBadgeEn: 'Recursive Fixed Point & Theorem 6',
    defaultParam: 2.0, // S = 2.0 -> sqrt(2) ≈ 1.4142
    defaultEpsilon: 0.01,
    defaultMaxN: 15,
    yDomain: [1.0, 2.5],
    monotonicity: 'strictly-decreasing',
    computeLimit: (s: number) => Math.sqrt(Math.max(0.25, s)),
    computeTerms: (maxN: number, s: number, epsilon: number) => {
      const safeS = Math.max(0.25, s);
      const L = Math.sqrt(safeS);
      const pts: SequenceTermPoint[] = [];
      let current = 2.0;
      for (let n = 1; n <= maxN; n++) {
        const err = Math.abs(current - L);
        pts.push({
          n,
          an: Math.round(current * 10000) / 10000,
          errorFromLimit: Math.round(err * 10000) / 10000,
          withinEpsilon: err < epsilon,
        });
        current = 0.5 * (current + safeS / current);
      }
      return pts;
    },
    descriptionTr:
      'Özyinelemeli (recursive) dizilerde her terim bir önceki terimden üretilir: a_{n+1} = (a_n + S/a_n)/2. AM-GM eşitsizliği gereği n ≥ 2 için a_n ≥ √S (alttan sınırlı) ve a_{n+1} ≤ a_n (monoton azalan) olduğundan Teorem 6 uyarınca L = √S sabit noktasına kuadratik hızla yakınsar.',
    descriptionEn:
      'In a recursively defined sequence, each term depends on its predecessor: a_{n+1} = (a_n + S/a_n)/2. Bounded below by √S via AM-GM and monotonically decreasing, Theorem 6 guarantees convergence to the fixed point L = √S.',
  },
};

/**
 * Computes the exact ε - N threshold index N such that for all n >= N (tested up to n = 500), |a_n - L| < ε
 */
export function computeEpsilonThresholdN(
  model: SequenceModelDefinition,
  param: number,
  epsilon: number
): number | null {
  const searchLimit = 500;
  const fullTerms = model.computeTerms(searchLimit, param, epsilon);
  let lastOutsideIndex = 0;
  for (const pt of fullTerms) {
    if (!pt.withinEpsilon) {
      lastOutsideIndex = pt.n;
    }
  }
  if (lastOutsideIndex >= searchLimit) {
    return null;
  }
  return lastOutsideIndex + 1;
}

/**
 * Solves a sequence model, evaluates ε - N convergence, Theorem 6 properties, and AI optimization analog
 */
export function solveSequenceModel(
  modelId: SequenceModelId,
  maxN?: number,
  epsilon?: number,
  paramOverride?: number
): SequenceSimulationResult {
  const model = SEQUENCE_MODELS[modelId] ?? SEQUENCE_MODELS['compound-euler'];
  const param =
    typeof paramOverride === 'number' && Number.isFinite(paramOverride)
      ? paramOverride
      : model.defaultParam;
  const eps =
    typeof epsilon === 'number' && Number.isFinite(epsilon) && epsilon > 0
      ? epsilon
      : model.defaultEpsilon;
  const nCount =
    typeof maxN === 'number' && Number.isFinite(maxN) && maxN >= 5
      ? Math.min(80, Math.round(maxN))
      : model.defaultMaxN;

  const limitL = Math.round(model.computeLimit(param) * 10000) / 10000;
  const terms = model.computeTerms(nCount, param, eps);
  const thresholdN = computeEpsilonThresholdN(model, param, eps);

  const values = terms.map((t) => t.an);
  const lowerBound = Math.round(Math.min(...values, limitL) * 10000) / 10000;
  const upperBound = Math.round(Math.max(...values, limitL) * 10000) / 10000;

  const theorem6Applies =
    model.monotonicity === 'strictly-increasing' ||
    model.monotonicity === 'strictly-decreasing' ||
    model.monotonicity === 'eventually-decreasing';

  const aiOptimizationAnalog: SequenceSimulationResult['aiOptimizationAnalog'] = {
    recurrenceLatex: '\\theta_{n+1} = \\theta_n - \\eta_n \\nabla L(\\theta_n), \\quad L(\\theta_{n+1}) \\le L(\\theta_n)',
    iterationBudgetN: thresholdN ?? 500,
    rateClass:
      modelId === 'heron-recursive'
        ? 'quadratic-O(log-log(1/eps))'
        : 'sublinear-O(1/n)',
    descriptionTr:
      'Derin öğrenmede her eğitim adımı (epoch n) bir kayıp dizisi {L_n} üretir. Thomas 10.1 Teorem 6 (Monoton Dizi Teoremi), kayıp fonksiyonu alttan sınırlı (L_n ≥ 0) ve monoton azalan (L_{n+1} ≤ L_n) olduğunda yakınsamayı matematiksel olarak garanti eder. ε-N eşiği N(ε) ise erken durdurma (early stopping) iterasyon bütçesidir.',
    descriptionEn:
      'In machine learning, each training step n generates a loss sequence {L_n}. By Thomas 10.1 Theorem 6 (Monotonic Sequence Theorem), if loss is bounded below (L_n ≥ 0) and monotonically non-increasing (L_{n+1} ≤ L_n), convergence to a finite limit L* is mathematically guaranteed. The ε-N threshold N(ε) defines the exact early-stopping iteration budget.',
  };

  return {
    model,
    param,
    epsilon: eps,
    maxN: nCount,
    limitL,
    thresholdN,
    isBounded: true,
    lowerBound,
    upperBound,
    monotonicity: model.monotonicity,
    theorem6Applies,
    terms,
    aiOptimizationAnalog,
  };
}

/**
 * Generates SVG geometry for the Sequence Plot (discrete dots, ε-tube corridor, threshold N vertical line, squeeze envelopes)
 */
export function generateSequenceVisualGeometry(
  result: SequenceSimulationResult
): SequenceVisualGeometry {
  const { model, terms, limitL, epsilon, thresholdN, maxN } = result;
  const [yMin, yMax] = model.yDomain;

  const width = 620;
  const height = 320;
  const padLeft = 48;
  const padRight = 24;
  const padTop = 22;
  const padBottom = 32;

  const nToPx = (n: number): number => {
    const clamped = Math.max(1, Math.min(maxN, n));
    const ratio = maxN > 1 ? (clamped - 1) / (maxN - 1) : 0;
    return padLeft + ratio * (width - padLeft - padRight);
  };

  const yToPy = (y: number): number => {
    const clamped = Math.max(yMin, Math.min(yMax, y));
    const ratio = (clamped - yMin) / (yMax - yMin);
    return height - padBottom - ratio * (height - padTop - padBottom);
  };

  const limitLinePy = Math.round(yToPy(limitL) * 10) / 10;
  const epsUpperPy = Math.round(yToPy(limitL + epsilon) * 10) / 10;
  const epsLowerPy = Math.round(yToPy(limitL - epsilon) * 10) / 10;

  const thresholdNPx =
    thresholdN !== null && thresholdN <= maxN
      ? Math.round(nToPx(thresholdN) * 10) / 10
      : null;

  const termDots = terms.map((pt) => ({
    n: pt.n,
    an: pt.an,
    px: Math.round(nToPx(pt.n) * 10) / 10,
    py: Math.round(yToPy(pt.an) * 10) / 10,
    withinEpsilon: pt.withinEpsilon,
  }));

  const hasEnvelopes = terms.some(
    (t) => typeof t.lowerEnvelope === 'number' && typeof t.upperEnvelope === 'number'
  );

  const lowerEnvelopePathD = hasEnvelopes
    ? terms
        .map(
          (t, i) =>
            `${i === 0 ? 'M' : 'L'} ${nToPx(t.n).toFixed(1)} ${yToPy(t.lowerEnvelope ?? 0).toFixed(1)}`
        )
        .join(' ')
    : null;

  const upperEnvelopePathD = hasEnvelopes
    ? terms
        .map(
          (t, i) =>
            `${i === 0 ? 'M' : 'L'} ${nToPx(t.n).toFixed(1)} ${yToPy(t.upperEnvelope ?? 0).toFixed(1)}`
        )
        .join(' ')
    : null;

  return {
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    limitLinePy,
    epsUpperPy,
    epsLowerPy,
    thresholdNPx,
    termDots,
    lowerEnvelopePathD,
    upperEnvelopePathD,
  };
}

