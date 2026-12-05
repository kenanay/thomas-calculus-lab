/**
 * Thomas' Calculus 13e — Chapter 10.6: Alternating Series and Conditional Convergence
 * (Alternanslı Seriler ve Koşullu Yakınsama, pp. 610–615)
 *
 * Pure mathematical engine separated from presentation.
 * Implements:
 * - Theorem 15 (The Alternating Series Test / Leibniz's Theorem):
 *   ∑_{n=1}^∞ (-1)^(n-1) u_n converges if:
 *   (1) u_n > 0, (2) u_n >= u_{n+1} for n >= N, (3) lim_{n→∞} u_n = 0.
 * - Theorem 16 (The Alternating Series Estimation Theorem):
 *   |R_n| = |L - s_n| <= u_{n+1}, and L lies strictly between s_n and s_{n+1}.
 * - Conditional vs. Absolute Convergence & Theorem 17 (Rearrangement Theorem).
 *
 * @author Kenan AY
 */

export type AlternatingSeriesModelId =
  | 'alt-harmonic'
  | 'alt-p-series'
  | 'alt-leibniz-pi4'
  | 'alt-nonmonotonic-trap';

export type AlternatingConvergenceClass =
  | 'conditionally-convergent'
  | 'absolutely-convergent'
  | 'divergent';

export interface AlternatingSeriesModelMeta {
  id: AlternatingSeriesModelId;
  latexSeries: string;
  latexExactSum: string;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  paramLabelTr: string;
  paramLabelEn: string;
  defaultParamP: number;
  minParamP: number;
  maxParamP: number;
  stepParamP: number;
  theoremNoteTr: string;
  theoremNoteEn: string;
}

export interface AlternatingStepPoint {
  n: number;
  /** Positive magnitude u_n = |a_n| */
  un: number;
  /** Signed term a_n = (-1)^(n-1) u_n */
  an: number;
  /** Partial sum s_n = ∑_{k=1}^n a_k */
  partialSumSn: number;
  /** Absolute partial sum S_n^(abs) = ∑_{k=1}^n u_k */
  absPartialSum: number;
  /** First unused term magnitude u_{n+1} (Theorem 16 error bound when applicable) */
  nextUnBound: number;
  /** Exact absolute error |L - s_n| if series converges to known L, else null */
  trueAbsError: number | null;
  /** Whether u_n >= u_{n+1} holds at step n */
  isDecreasingStep: boolean;
}

export interface AlternatingSeriesSimulationInput {
  modelId: AlternatingSeriesModelId;
  /** Exponent or scale parameter p in [0.5, 2.5] */
  paramP: number;
  /** Number of terms N in [4, 24] */
  maxN: number;
}

export interface AlternatingSeriesSimulationResult {
  modelId: AlternatingSeriesModelId;
  paramP: number;
  maxN: number;
  convergenceClass: AlternatingConvergenceClass;
  isConvergent: boolean;
  /** Theorem 15 conditions check */
  cond1Positive: boolean;
  cond2Nonincreasing: boolean;
  cond3LimitZero: boolean;
  leibnizConditionsHold: boolean;
  /** Exact sum L if convergent, null if divergent */
  exactLimitL: number | null;
  /** Partial sum s_N at n = N */
  partialSumAtMaxN: number;
  /** Next partial sum s_{N+1} (showing L bracketed between s_N and s_{N+1}) */
  nextPartialSumAtMaxN: number;
  /** Absolute partial sum ∑_{n=1}^N u_n */
  absPartialSumAtMaxN: number;
  /** Theorem 16 truncation error upper bound u_{N+1} (null if Leibniz conditions fail) */
  theorem16ErrorBound: number | null;
  /** True truncation error |L - s_N| (null if divergent) */
  trueErrorAtMaxN: number | null;
  steps: AlternatingStepPoint[];
}

export interface AlternatingVisualPoint {
  n: number;
  xSvg: number;
  partialSumY: number;
  upperEnvelopeY: number;
  lowerEnvelopeY: number;
}

export interface AlternatingVisualGeometry {
  width: number;
  height: number;
  paddingLeft: number;
  paddingRight: number;
  paddingTop: number;
  paddingBottom: number;
  limitLineY: number | null;
  zigzagPolylineD: string;
  oddUpperEnvelopeD: string;
  evenLowerEnvelopeD: string;
  points: AlternatingVisualPoint[];
}

export const ALTERNATING_SERIES_MODELS: Record<
  AlternatingSeriesModelId,
  AlternatingSeriesModelMeta
> = {
  'alt-harmonic': {
    id: 'alt-harmonic',
    latexSeries: '\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n} = 1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\cdots',
    latexExactSum: 'L = \\ln 2 \\approx 0.6931, \\quad |L - s_n| \\le \\frac{1}{n+1}',
    titleTr: 'Alternanslı Harmonik Seri: ∑ (-1)^(n-1) / n = ln 2 (Teorem 15 & 16)',
    titleEn: 'Alternating Harmonic Series: ∑ (-1)^(n-1) / n = ln 2 (Theorems 15 & 16)',
    categoryTr: 'Teorem 15 & 16 / Koşullu Yakınsak (L = ln 2)',
    categoryEn: 'Theorems 15 & 16 / Conditionally Convergent (L = ln 2)',
    paramLabelTr: 'Harmonik Ölçek k',
    paramLabelEn: 'Harmonic Scale k',
    defaultParamP: 1.0,
    minParamP: 0.5,
    maxParamP: 2.0,
    stepParamP: 0.25,
    theoremNoteTr:
      'Thomas 10.6 Örnek 1 & s. 612: u_n = 1/n > 0 dizisi monoton azalandır (1/n > 1/(n+1)) ve 0’a yakınsar. Teorem 15 uyarınca seri L = ln 2 ≈ 0.6931 değerine yakınsar; ancak mutlak değer serisi ∑ 1/n = ∞ ıraksadığı için seri KOŞULLU YAKINSAKTIR.',
    theoremNoteEn:
      'Thomas 10.6 Example 1 & p. 612: Since u_n = 1/n > 0 is decreasing and u_n → 0, the series converges to L = ln 2 ≈ 0.6931 by Theorem 15. Because ∑ 1/n = ∞ diverges, the series is CONDITIONALLY CONVERGENT.',
  },
  'alt-p-series': {
    id: 'alt-p-series',
    latexSeries: '\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n^p}',
    latexExactSum:
      '0 < p \\le 1: \\text{Koşullu Yakınsak}, \\quad p > 1: \\text{Mutlak Yakınsak } (p=2 \\implies \\pi^2/12)',
    titleTr: 'Alternanslı p-Serisi: ∑ (-1)^(n-1) / n^p (Koşullu vs Mutlak Spektrum)',
    titleEn: 'Alternating p-Series: ∑ (-1)^(n-1) / n^p (Conditional vs Absolute Spectrum)',
    categoryTr: 'Koşullu (0 < p ≤ 1) vs Mutlak Yakınsama (p > 1)',
    categoryEn: 'Conditional (0 < p ≤ 1) vs Absolute Convergence (p > 1)',
    paramLabelTr: 'Polinom Üssü p',
    paramLabelEn: 'Polynomial Exponent p',
    defaultParamP: 2.0,
    minParamP: 0.5,
    maxParamP: 2.5,
    stepParamP: 0.25,
    theoremNoteTr:
      'Thomas 10.6 s. 612: Her p > 0 için u_n = 1/n^p pozitif, azalan ve sıfıra yakınsak olduğundan seri Teorem 15 ile daima yakınsar! Ancak p > 1 iken ∑ 1/n^p < ∞ olduğundan MUTLAK YAKINSAK (p=2 için L = π²/12 ≈ 0.8225), 0 < p ≤ 1 iken KOŞULLU YAKINSAKTIR.',
    theoremNoteEn:
      'Thomas 10.6 p. 612: For every p > 0, u_n = 1/n^p is positive, decreasing, and approaches 0, so the series converges by Theorem 15! For p > 1 it converges ABSOLUTELY (for p=2, L = π²/12 ≈ 0.8225), whereas for 0 < p ≤ 1 it converges CONDITIONALLY.',
  },
  'alt-leibniz-pi4': {
    id: 'alt-leibniz-pi4',
    latexSeries: '\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{2n - 1} = 1 - \\frac{1}{3} + \\frac{1}{5} - \\frac{1}{7} + \\cdots',
    latexExactSum: 'L = \\frac{\\pi}{4} \\approx 0.7854, \\quad |L - s_n| \\le \\frac{1}{2n + 1}',
    titleTr: 'Gregory–Leibniz π/4 Serisi: ∑ (-1)^(n-1) / (2n - 1) = π/4',
    titleEn: 'Gregory–Leibniz π/4 Series: ∑ (-1)^(n-1) / (2n - 1) = π/4',
    categoryTr: 'Teorem 15 & 16 / Koşullu Yakınsak (L = π / 4)',
    categoryEn: 'Theorems 15 & 16 / Conditionally Convergent (L = π / 4)',
    paramLabelTr: 'Çarpan Ölçeği k',
    paramLabelEn: 'Scale Factor k',
    defaultParamP: 1.0,
    minParamP: 0.5,
    maxParamP: 2.0,
    stepParamP: 0.25,
    theoremNoteTr:
      'Thomas 10.6: Tek sayıların çarpmaya göre terslerinden oluşan u_n = 1/(2n-1) dizisi Teorem 15’in üç koşulunu sağlar ve L = arctan(1) = π/4 ≈ 0.7854 değerine koşullu yakınsar. Teorem 16 uyarınca hata |π/4 - s_n| ≤ 1/(2n+1) ile sınırlıdır.',
    theoremNoteEn:
      'Thomas 10.6: With odd-reciprocal magnitudes u_n = 1/(2n-1), the series satisfies all three conditions of Theorem 15 and converges conditionally to L = arctan(1) = π/4 ≈ 0.7854, with error bounded by |π/4 - s_n| ≤ 1/(2n+1).',
  },
  'alt-nonmonotonic-trap': {
    id: 'alt-nonmonotonic-trap',
    latexSeries: '1 - \\frac{1}{2} + \\frac{1}{2} - \\frac{1}{4} + \\frac{1}{3} - \\frac{1}{8} + \\cdots',
    latexExactSum: 'u_{2k-1} = \\frac{1}{k}, \\; u_{2k} = \\frac{1}{2^k} \\implies u_n \\not\\ge u_{n+1} \\; (\\text{Iraksak})',
    titleTr: 'Teorem 15 Koşul 2 İhlali Tuzağı: Monoton Olmayan Alternanslı Seri (Örnek 2)',
    titleEn: 'Theorem 15 Condition 2 Violation Trap: Nonmonotonic Alternating Series (Ex. 2)',
    categoryTr: 'Örnek 2 (s. 611) / u_n → 0 Ama Azalan Değil (Iraksak)',
    categoryEn: 'Example 2 (p. 611) / u_n → 0 Yet Not Decreasing (Divergent)',
    paramLabelTr: 'Ölçek Çarpanı k',
    paramLabelEn: 'Scale Factor k',
    defaultParamP: 1.0,
    minParamP: 0.5,
    maxParamP: 2.0,
    stepParamP: 0.25,
    theoremNoteTr:
      'Thomas 10.6 Örnek 2 (s. 611): u_n > 0 (Koşul 1) ve u_n → 0 (Koşul 3) sağlandığı halde, u_2 = 1/2 = 0.5000 ve u_4 = 1/4 = 0.2500 < u_5 = 1/3 = 0.3333 olduğu için Koşul 2 (u_n ≥ u_{n+1}) İHLAL EDİLİR! Pozitif harmonik terimler negatif geometrik terimlere baskın gelir ve seri +∞’a ıraksar.',
    theoremNoteEn:
      'Thomas 10.6 Example 2 (p. 611): Even though u_n > 0 (Condition 1) and u_n → 0 (Condition 3) hold, Condition 2 (u_n ≥ u_{n+1}) FAILS because u_4 = 1/4 < u_5 = 1/3! The positive harmonic terms overwhelm the negative geometric terms and the series diverges to +∞.',
  },
};

function clampFinite(val: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, val));
}

function round4(val: number): number {
  return Number(val.toFixed(4));
}

function evaluateMagnitudeUn(
  modelId: AlternatingSeriesModelId,
  n: number,
  paramP: number
): number {
  switch (modelId) {
    case 'alt-harmonic':
      return paramP / n;
    case 'alt-p-series':
      return 1.0 / Math.pow(n, paramP);
    case 'alt-leibniz-pi4':
      return paramP / (2 * n - 1);
    case 'alt-nonmonotonic-trap': {
      if (n % 2 === 1) {
        const k = (n + 1) / 2;
        return paramP / k;
      }
      const k = n / 2;
      return paramP / Math.pow(2, k);
    }
  }
}

/**
 * High-precision asymptotic sum for alternating p-series ∑_{n=1}^∞ (-1)^(n-1) / n^p
 * using Euler-Maclaurin / averaging of consecutive partial sums at large N = 400.
 */
function computeExactAlternatingLimit(
  modelId: AlternatingSeriesModelId,
  paramP: number
): number | null {
  switch (modelId) {
    case 'alt-harmonic':
      return paramP * Math.LN2;
    case 'alt-leibniz-pi4':
      return paramP * (Math.PI / 4.0);
    case 'alt-nonmonotonic-trap':
      return null;
    case 'alt-p-series': {
      if (Math.abs(paramP - 1.0) < 1e-6) return Math.LN2;
      if (Math.abs(paramP - 2.0) < 1e-6) return (Math.PI * Math.PI) / 12.0;
      // Compute midpoint of s_400 and s_401 for high accuracy
      let sum = 0.0;
      const nLarge = 400;
      for (let k = 1; k <= nLarge; k++) {
        const sign = k % 2 === 1 ? 1.0 : -1.0;
        sum += sign / Math.pow(k, paramP);
      }
      const nextTerm = 1.0 / Math.pow(nLarge + 1, paramP);
      return sum + 0.5 * nextTerm;
    }
  }
}

/**
 * Pure simulation of Thomas 10.6 Alternating Series Test (Theorem 15),
 * Alternating Series Estimation Theorem (Theorem 16), and Conditional/Absolute Convergence.
 */
export function simulateAlternatingSeries(
  input: AlternatingSeriesSimulationInput
): AlternatingSeriesSimulationResult {
  const meta =
    ALTERNATING_SERIES_MODELS[input.modelId] ?? ALTERNATING_SERIES_MODELS['alt-harmonic'];
  const paramP = round4(
    clampFinite(input.paramP, meta.minParamP, meta.maxParamP, meta.defaultParamP)
  );
  const maxN = Math.round(clampFinite(input.maxN, 4, 24, 10));

  const cond1Positive = true;
  const cond2Nonincreasing = meta.id !== 'alt-nonmonotonic-trap';
  const cond3LimitZero = true;
  const leibnizConditionsHold = cond1Positive && cond2Nonincreasing && cond3LimitZero;

  let convergenceClass: AlternatingConvergenceClass = 'conditionally-convergent';
  let isConvergent = true;

  if (meta.id === 'alt-nonmonotonic-trap') {
    convergenceClass = 'divergent';
    isConvergent = false;
  } else if (meta.id === 'alt-p-series') {
    if (paramP > 1.0) {
      convergenceClass = 'absolutely-convergent';
    } else {
      convergenceClass = 'conditionally-convergent';
    }
    isConvergent = true;
  } else {
    convergenceClass = 'conditionally-convergent';
    isConvergent = true;
  }

  const rawExactLimit = computeExactAlternatingLimit(meta.id, paramP);
  const exactLimitL = rawExactLimit !== null ? round4(rawExactLimit) : null;

  const steps: AlternatingStepPoint[] = [];
  let partialSumSn = 0.0;
  let absPartialSum = 0.0;

  for (let n = 1; n <= maxN; n++) {
    const un = evaluateMagnitudeUn(meta.id, n, paramP);
    const nextUn = evaluateMagnitudeUn(meta.id, n + 1, paramP);
    const sign = n % 2 === 1 ? 1.0 : -1.0;
    const an = sign * un;

    partialSumSn += an;
    absPartialSum += un;

    const trueAbsError =
      rawExactLimit !== null ? round4(Math.abs(rawExactLimit - partialSumSn)) : null;

    steps.push({
      n,
      un: round4(un),
      an: round4(an),
      partialSumSn: round4(partialSumSn),
      absPartialSum: round4(absPartialSum),
      nextUnBound: round4(nextUn),
      trueAbsError,
      isDecreasingStep: un + 1e-12 >= nextUn,
    });
  }

  const lastStep = steps[steps.length - 1] ?? {
    n: maxN,
    un: 0,
    an: 0,
    partialSumSn: 0,
    absPartialSum: 0,
    nextUnBound: 0,
    trueAbsError: null,
    isDecreasingStep: true,
  };

  const signNext = (maxN + 1) % 2 === 1 ? 1.0 : -1.0;
  const rawNextUn = evaluateMagnitudeUn(meta.id, maxN + 1, paramP);
  const nextPartialSumAtMaxN = round4(
    (steps.reduce((acc, s) => acc + (s.n <= maxN ? evaluateMagnitudeUn(meta.id, s.n, paramP) * (s.n % 2 === 1 ? 1 : -1) : 0), 0)) +
      signNext * rawNextUn
  );

  return {
    modelId: meta.id,
    paramP,
    maxN,
    convergenceClass,
    isConvergent,
    cond1Positive,
    cond2Nonincreasing,
    cond3LimitZero,
    leibnizConditionsHold,
    exactLimitL,
    partialSumAtMaxN: lastStep.partialSumSn,
    nextPartialSumAtMaxN,
    absPartialSumAtMaxN: lastStep.absPartialSum,
    theorem16ErrorBound: leibnizConditionsHold ? lastStep.nextUnBound : null,
    trueErrorAtMaxN: lastStep.trueAbsError,
    steps,
  };
}

/**
 * Builds deterministic 2D SVG coordinate geometry showing the alternating partial sums s_n
 * oscillating above (odd n) and below (even n) the target sum L.
 */
export function buildAlternatingVisualGeometry(
  result: AlternatingSeriesSimulationResult,
  width = 720,
  height = 300
): AlternatingVisualGeometry {
  const paddingLeft = 54;
  const paddingRight = 28;
  const paddingTop = 26;
  const paddingBottom = 38;

  const plotW = width - paddingLeft - paddingRight;
  const plotH = height - paddingTop - paddingBottom;

  let minVal = 0.0;
  let maxVal = 1.2;
  for (const s of result.steps) {
    if (s.partialSumSn < minVal) minVal = s.partialSumSn;
    if (s.partialSumSn > maxVal) maxVal = s.partialSumSn;
  }
  if (result.exactLimitL !== null) {
    if (result.exactLimitL < minVal) minVal = result.exactLimitL;
    if (result.exactLimitL > maxVal) maxVal = result.exactLimitL;
  }

  const span = Math.max(0.25, maxVal - minVal);
  const yMin = Math.max(0, minVal - span * 0.15);
  const yMax = maxVal + span * 0.15;

  const toX = (n: number): number => {
    if (result.maxN <= 1) return paddingLeft;
    return Number((paddingLeft + ((n - 1) / (result.maxN - 1)) * plotW).toFixed(2));
  };

  const toY = (v: number): number => {
    const clamped = Math.min(yMax, Math.max(yMin, v));
    return Number(
      (paddingTop + plotH - ((clamped - yMin) / (yMax - yMin)) * plotH).toFixed(2)
    );
  };

  const limitLineY = result.exactLimitL !== null ? toY(result.exactLimitL) : null;

  const points: AlternatingVisualPoint[] = result.steps.map((s) => {
    const xSvg = toX(s.n);
    const partialSumY = toY(s.partialSumSn);
    const upperVal =
      result.exactLimitL !== null ? result.exactLimitL + s.nextUnBound : s.partialSumSn;
    const lowerVal =
      result.exactLimitL !== null ? result.exactLimitL - s.nextUnBound : s.partialSumSn;
    return {
      n: s.n,
      xSvg,
      partialSumY,
      upperEnvelopeY: toY(upperVal),
      lowerEnvelopeY: toY(lowerVal),
    };
  });

  const zigzagPolylineD = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.xSvg} ${pt.partialSumY}`)
    .join(' ');

  const oddPoints = points.filter((pt) => pt.n % 2 === 1);
  const evenPoints = points.filter((pt) => pt.n % 2 === 0);

  const oddUpperEnvelopeD = oddPoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.xSvg} ${pt.partialSumY}`)
    .join(' ');

  const evenLowerEnvelopeD = evenPoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.xSvg} ${pt.partialSumY}`)
    .join(' ');

  return {
    width,
    height,
    paddingLeft,
    paddingRight,
    paddingTop,
    paddingBottom,
    limitLineY,
    zigzagPolylineD,
    oddUpperEnvelopeD,
    evenLowerEnvelopeD,
    points,
  };
}

