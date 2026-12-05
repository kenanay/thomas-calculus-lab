/**
 * Thomas' Calculus 13e — Chapter 10.5: Absolute Convergence; The Ratio and Root Tests
 * (Mutlak Yakınsama; Oran ve Kök Testleri, pp. 604–609)
 *
 * Pure mathematical engine separated from presentation.
 * Implements:
 * - Theorem 12 (Absolute Convergence Implies Convergence): ∑ |a_n| < ∞ ⟹ ∑ a_n converges
 * - Theorem 13 (The Ratio Test): ρ = lim_{n→∞} |a_{n+1} / a_n|
 * - Theorem 14 (The Root Test): ρ = lim_{n→∞} |a_n|^(1/n)
 *   - ρ < 1: Absolutely Convergent
 *   - ρ > 1: Divergent
 *   - ρ = 1: Test Inconclusive (requires Integral/Comparison/p-series tests)
 *
 * @author Kenan AY
 */

export type RatioRootModelId =
  | 'ratio-factorial-exp'
  | 'ratio-poly-exp'
  | 'root-nth-power'
  | 'inconclusive-p-series';

export type RatioRootPrimaryTest = 'ratio-test' | 'root-test' | 'both-inconclusive';

export type RatioRootVerdict =
  | 'absolutely-convergent'
  | 'divergent'
  | 'inconclusive-convergent'
  | 'inconclusive-divergent';

export interface RatioRootModelMeta {
  id: RatioRootModelId;
  primaryTest: RatioRootPrimaryTest;
  latexSeries: string;
  latexTestExpression: string;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  paramLabelTr: string;
  paramLabelEn: string;
  defaultParamX: number;
  minParamX: number;
  maxParamX: number;
  stepParamX: number;
  theoremNoteTr: string;
  theoremNoteEn: string;
}

export interface RatioRootStepPoint {
  n: number;
  /** Signed term a_n */
  an: number;
  /** Absolute term |a_n| */
  absAn: number;
  /** Signed partial sum s_n = ∑_{k=1}^n a_k */
  signedPartialSum: number;
  /** Absolute partial sum S_n^(abs) = ∑_{k=1}^n |a_k| */
  absPartialSum: number;
  /** Consecutive ratio r_n = |a_{n+1} / a_n| */
  ratioRn: number;
  /** n-th root q_n = |a_n|^(1/n) */
  rootQn: number;
}

export interface RatioRootSimulationInput {
  modelId: RatioRootModelId;
  /** Model parameter x (exponential base, geometric factor, or p-exponent) */
  paramX: number;
  /** Number of terms N in [5, 25] */
  maxN: number;
}

export interface RatioRootSimulationResult {
  modelId: RatioRootModelId;
  primaryTest: RatioRootPrimaryTest;
  paramX: number;
  maxN: number;
  /** Asymptotic limit ρ = lim |a_{n+1}/a_n| = lim |a_n|^(1/n) */
  limitRho: number;
  /** Verdict under Theorems 12, 13, 14 */
  verdict: RatioRootVerdict;
  isConvergent: boolean;
  isTestConclusive: boolean;
  /** Signed partial sum s_N = ∑_{n=1}^N a_n */
  signedPartialSumAtMaxN: number;
  /** Absolute partial sum S_N^(abs) = ∑_{n=1}^N |a_n| */
  absPartialSumAtMaxN: number;
  /** Ratio r_N = |a_{N+1}/a_N| at n = N */
  ratioAtMaxN: number;
  /** Root q_N = |a_N|^(1/N) at n = N */
  rootAtMaxN: number;
  /** Geometric tail error bound when ratio r_N < 1: |a_{N+1}| / (1 - r_N) */
  geometricTailBound: number | null;
  steps: RatioRootStepPoint[];
}

export interface RatioRootVisualPoint {
  n: number;
  xSvg: number;
  ratioY: number;
  rootY: number;
  absTermBarTopY: number;
  absTermBarHeight: number;
}

export interface RatioRootVisualGeometry {
  width: number;
  height: number;
  paddingLeft: number;
  paddingRight: number;
  paddingTop: number;
  paddingBottom: number;
  criticalRhoOneY: number;
  limitRhoY: number;
  ratioPolylineD: string;
  rootPolylineD: string;
  points: RatioRootVisualPoint[];
}

export const RATIO_ROOT_MODELS: Record<RatioRootModelId, RatioRootModelMeta> = {
  'ratio-factorial-exp': {
    id: 'ratio-factorial-exp',
    primaryTest: 'ratio-test',
    latexSeries: '\\sum_{n=1}^{\\infty} \\frac{x^n}{n!}',
    latexTestExpression:
      'r_n = \\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{x}{n+1} \\to \\rho = 0 < 1',
    titleTr: 'Oran Testi: Faktöriyel vs Üstel ∑ x^n / n! (Teorem 13)',
    titleEn: 'Ratio Test: Factorial vs Exponential ∑ x^n / n! (Theorem 13)',
    categoryTr: 'Teorem 13(1) / ρ = 0 < 1 (Her x İçin Mutlak Yakınsak)',
    categoryEn: 'Theorem 13(1) / ρ = 0 < 1 (Absolutely Convergent for All x)',
    paramLabelTr: 'Üstel Taban x',
    paramLabelEn: 'Exponential Base x',
    defaultParamX: 2.0,
    minParamX: 0.5,
    maxParamX: 4.0,
    stepParamX: 0.25,
    theoremNoteTr:
      'Thomas 10.5 Teorem 13: a_n = x^n / n! serisinde ardışık terim oranı r_n = |a_{n+1}/a_n| = x/(n+1) olduğundan, x ne kadar büyük seçilirse seçilsin n → ∞ iken ρ = 0 < 1 bulunur. Seri her x için e^x - 1 değerine mutlak yakınsar.',
    theoremNoteEn:
      'Thomas 10.5 Theorem 13: For a_n = x^n / n!, the consecutive ratio r_n = |a_{n+1}/a_n| = x/(n+1) → ρ = 0 < 1 as n → ∞ regardless of how large x is. The series converges absolutely to e^x - 1 for all x.',
  },
  'ratio-poly-exp': {
    id: 'ratio-poly-exp',
    primaryTest: 'ratio-test',
    latexSeries: '\\sum_{n=1}^{\\infty} (-1)^{n-1} n^2 x^n',
    latexTestExpression:
      'r_n = \\left|\\frac{a_{n+1}}{a_n}\\right| = \\left(\\frac{n+1}{n}\\right)^2 x \\to \\rho = x',
    titleTr: 'Mutlak Yakınsama & Oran Testi: ∑ (-1)^(n-1) n² x^n (Teorem 12 & 13)',
    titleEn: 'Absolute Convergence & Ratio Test: ∑ (-1)^(n-1) n² x^n (Theorems 12 & 13)',
    categoryTr: 'Teorem 12 & 13 / ρ = x (< 1 Mutlak Yakınsak, > 1 Iraksak)',
    categoryEn: 'Theorems 12 & 13 / ρ = x (< 1 Abs. Convergent, > 1 Divergent)',
    paramLabelTr: 'Oran Çarpanı x',
    paramLabelEn: 'Ratio Factor x',
    defaultParamX: 0.5,
    minParamX: 0.2,
    maxParamX: 1.4,
    stepParamX: 0.1,
    theoremNoteTr:
      'Thomas 10.5 Teorem 12 & 13: İşaret değiştiren bu seride |a_n| = n² x^n mutlak terimlerine Oran Testi uygulandığında r_n = ((n+1)/n)² x → ρ = x bulunur. x < 1 için ∑ |a_n| yakınsar ve Teorem 12 uyarınca ∑ a_n mutlak yakınsaktır; x > 1 için terimler büyür ve seri ıraksar.',
    theoremNoteEn:
      'Thomas 10.5 Theorems 12 & 13: Applying the Ratio Test to the absolute terms |a_n| = n² x^n yields r_n = ((n+1)/n)² x → ρ = x. For x < 1, ∑ |a_n| converges so ∑ a_n converges absolutely by Theorem 12; for x > 1, the series diverges.',
  },
  'root-nth-power': {
    id: 'root-nth-power',
    primaryTest: 'root-test',
    latexSeries: '\\sum_{n=1}^{\\infty} \\left(\\frac{x n}{2n + 1}\\right)^n',
    latexTestExpression:
      'q_n = \\sqrt[n]{|a_n|} = \\frac{x n}{2n + 1} \\to \\rho = \\frac{x}{2}',
    titleTr: 'Kök Testi: n. Kuvvet Serisi ∑ (x·n / (2n + 1))^n (Teorem 14)',
    titleEn: 'Root Test: n-th Power Series ∑ (x·n / (2n + 1))^n (Theorem 14)',
    categoryTr: 'Teorem 14 / Kök Limiti ρ = x / 2',
    categoryEn: 'Theorem 14 / Root Limit ρ = x / 2',
    paramLabelTr: 'Pay Çarpanı x',
    paramLabelEn: 'Numerator Factor x',
    defaultParamX: 1.0,
    minParamX: 0.5,
    maxParamX: 2.5,
    stepParamX: 0.25,
    theoremNoteTr:
      'Thomas 10.5 Örnek 4 (Teorem 14): Genel terim n. kuvvet içerdiğinde n. dereceden kök q_n = |a_n|^(1/n) = x·n/(2n+1) alınır ve n → ∞ iken ρ = x/2 bulunur. x < 2 (ρ < 1) iken seri mutlak yakınsak, x > 2 (ρ > 1) iken ıraksaktır.',
    theoremNoteEn:
      'Thomas 10.5 Example 4 (Theorem 14): Because the n-th term is raised to the n-th power, taking the n-th root gives q_n = |a_n|^(1/n) = x·n/(2n+1) → ρ = x/2. The series converges absolutely for x < 2 (ρ < 1) and diverges for x > 2 (ρ > 1).',
  },
  'inconclusive-p-series': {
    id: 'inconclusive-p-series',
    primaryTest: 'both-inconclusive',
    latexSeries: '\\sum_{n=1}^{\\infty} \\frac{1}{n^p}',
    latexTestExpression:
      '\\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n\\to\\infty} \\sqrt[n]{|a_n|} = \\rho = 1 \\quad (\\text{Kararsız})',
    titleTr: 'ρ = 1 Kararsızlık Tuzağı: p-Serisi ∑ 1 / n^p (Teorem 13.3 & 14.3)',
    titleEn: 'ρ = 1 Inconclusive Trap: p-Series ∑ 1 / n^p (Theorems 13.3 & 14.3)',
    categoryTr: 'Teorem 13(3) & 14(3) / ρ = 1 Kararsız (p-Serisi Testi Gerekir)',
    categoryEn: 'Theorems 13(3) & 14(3) / ρ = 1 Inconclusive (Requires p-Series Test)',
    paramLabelTr: 'Polinom Üssü p',
    paramLabelEn: 'Polynomial Exponent p',
    defaultParamX: 2.0,
    minParamX: 0.5,
    maxParamX: 3.0,
    stepParamX: 0.5,
    theoremNoteTr:
      'Thomas 10.5 s. 608: Her p > 0 için lim (n/(n+1))^p = 1 ve lim (1/n^p)^(1/n) = 1 olduğundan hem Oran hem Kök Testi ρ = 1 verir ve KARARSIZ kalır! Gerçek yakınsaklık §10.3 İntegral Testiyle belirlenir: p > 1 iken yakınsak, p ≤ 1 iken ıraksak.',
    theoremNoteEn:
      'Thomas 10.5 p. 608: For any p > 0, both lim (n/(n+1))^p = 1 and lim (1/n^p)^(1/n) = 1 yield ρ = 1, so both Ratio and Root Tests are INCONCLUSIVE! True convergence is decided by §10.3 Integral Test: convergent for p > 1, divergent for p ≤ 1.',
  },
};

function clampFinite(val: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, val));
}

function round4(val: number): number {
  return Number(val.toFixed(4));
}

function factorial(n: number): number {
  let res = 1.0;
  for (let k = 2; k <= n; k++) {
    res *= k;
  }
  return res;
}

function evaluateTerm(modelId: RatioRootModelId, n: number, paramX: number): number {
  switch (modelId) {
    case 'ratio-factorial-exp':
      return Math.pow(paramX, n) / factorial(n);
    case 'ratio-poly-exp': {
      const sign = n % 2 === 1 ? 1.0 : -1.0;
      return sign * n * n * Math.pow(paramX, n);
    }
    case 'root-nth-power':
      return Math.pow((paramX * n) / (2 * n + 1), n);
    case 'inconclusive-p-series':
      return 1.0 / Math.pow(n, paramX);
  }
}

/**
 * Pure simulation of Thomas 10.5 Absolute Convergence, Ratio Test, and Root Test.
 */
export function simulateRatioRootTest(
  input: RatioRootSimulationInput
): RatioRootSimulationResult {
  const meta = RATIO_ROOT_MODELS[input.modelId] ?? RATIO_ROOT_MODELS['ratio-factorial-exp'];
  const paramX = round4(
    clampFinite(input.paramX, meta.minParamX, meta.maxParamX, meta.defaultParamX)
  );
  const maxN = Math.round(clampFinite(input.maxN, 5, 25, 10));

  let limitRho = 0.0;
  let verdict: RatioRootVerdict = 'absolutely-convergent';
  let isConvergent = true;
  let isTestConclusive = true;

  switch (meta.id) {
    case 'ratio-factorial-exp':
      limitRho = 0.0;
      verdict = 'absolutely-convergent';
      isConvergent = true;
      isTestConclusive = true;
      break;
    case 'ratio-poly-exp':
      limitRho = round4(paramX);
      if (Math.abs(paramX - 1.0) < 1e-6) {
        verdict = 'inconclusive-divergent';
        isConvergent = false;
        isTestConclusive = false;
      } else if (paramX < 1.0) {
        verdict = 'absolutely-convergent';
        isConvergent = true;
        isTestConclusive = true;
      } else {
        verdict = 'divergent';
        isConvergent = false;
        isTestConclusive = true;
      }
      break;
    case 'root-nth-power':
      limitRho = round4(paramX / 2.0);
      if (Math.abs(limitRho - 1.0) < 1e-6) {
        verdict = 'inconclusive-divergent';
        isConvergent = false;
        isTestConclusive = false;
      } else if (limitRho < 1.0) {
        verdict = 'absolutely-convergent';
        isConvergent = true;
        isTestConclusive = true;
      } else {
        verdict = 'divergent';
        isConvergent = false;
        isTestConclusive = true;
      }
      break;
    case 'inconclusive-p-series':
      limitRho = 1.0;
      isTestConclusive = false;
      if (paramX > 1.0) {
        verdict = 'inconclusive-convergent';
        isConvergent = true;
      } else {
        verdict = 'inconclusive-divergent';
        isConvergent = false;
      }
      break;
  }

  const steps: RatioRootStepPoint[] = [];
  let signedPartialSum = 0.0;
  let absPartialSum = 0.0;

  for (let n = 1; n <= maxN; n++) {
    const an = evaluateTerm(meta.id, n, paramX);
    const nextAn = evaluateTerm(meta.id, n + 1, paramX);
    const absAn = Math.abs(an);
    const absNextAn = Math.abs(nextAn);

    signedPartialSum += an;
    absPartialSum += absAn;

    const ratioRn = absAn > 1e-15 ? absNextAn / absAn : 0.0;
    const rootQn = Math.pow(absAn, 1.0 / n);

    steps.push({
      n,
      an: round4(an),
      absAn: round4(absAn),
      signedPartialSum: round4(signedPartialSum),
      absPartialSum: round4(absPartialSum),
      ratioRn: round4(ratioRn),
      rootQn: round4(rootQn),
    });
  }

  const lastStep = steps[steps.length - 1] ?? {
    n: maxN,
    an: 0,
    absAn: 0,
    signedPartialSum: 0,
    absPartialSum: 0,
    ratioRn: 0,
    rootQn: 0,
  };

  const rawAnMax = evaluateTerm(meta.id, maxN, paramX);
  const rawNextAnMax = evaluateTerm(meta.id, maxN + 1, paramX);
  const rawRatioAtMax =
    Math.abs(rawAnMax) > 1e-15 ? Math.abs(rawNextAnMax) / Math.abs(rawAnMax) : 0.0;

  let geometricTailBound: number | null = null;
  if (isConvergent && isTestConclusive && rawRatioAtMax < 0.99) {
    geometricTailBound = round4(Math.abs(rawNextAnMax) / (1.0 - rawRatioAtMax));
  }

  return {
    modelId: meta.id,
    primaryTest: meta.primaryTest,
    paramX,
    maxN,
    limitRho,
    verdict,
    isConvergent,
    isTestConclusive,
    signedPartialSumAtMaxN: lastStep.signedPartialSum,
    absPartialSumAtMaxN: lastStep.absPartialSum,
    ratioAtMaxN: lastStep.ratioRn,
    rootAtMaxN: lastStep.rootQn,
    geometricTailBound,
    steps,
  };
}

/**
 * Builds deterministic 2D SVG coordinate geometry comparing r_n = |a_{n+1}/a_n|
 * and q_n = |a_n|^(1/n) against the critical threshold ρ = 1.
 */
export function buildRatioRootVisualGeometry(
  result: RatioRootSimulationResult,
  width = 720,
  height = 300
): RatioRootVisualGeometry {
  const paddingLeft = 54;
  const paddingRight = 28;
  const paddingTop = 26;
  const paddingBottom = 38;

  const plotW = width - paddingLeft - paddingRight;
  const plotH = height - paddingTop - paddingBottom;

  let maxVal = 1.35;
  let maxAbsTerm = 0.01;
  for (const s of result.steps) {
    if (s.ratioRn > maxVal) maxVal = s.ratioRn;
    if (s.rootQn > maxVal) maxVal = s.rootQn;
    if (s.absAn > maxAbsTerm) maxAbsTerm = s.absAn;
  }
  maxVal = Math.min(3.0, maxVal * 1.12);

  const toX = (n: number): number => {
    if (result.maxN <= 1) return paddingLeft;
    return Number((paddingLeft + ((n - 1) / (result.maxN - 1)) * plotW).toFixed(2));
  };

  const toY = (v: number): number => {
    const clamped = Math.min(maxVal, Math.max(0, v));
    return Number((paddingTop + plotH - (clamped / maxVal) * plotH).toFixed(2));
  };

  const criticalRhoOneY = toY(1.0);
  const limitRhoY = toY(result.limitRho);
  const baselineY = toY(0);

  const points: RatioRootVisualPoint[] = result.steps.map((s) => {
    const xSvg = toX(s.n);
    const ratioY = toY(s.ratioRn);
    const rootY = toY(s.rootQn);
    const normalizedTerm = Math.min(1.0, s.absAn / maxAbsTerm) * (plotH * 0.45);
    const absTermBarHeight = Number(Math.max(1.5, normalizedTerm).toFixed(2));
    const absTermBarTopY = Number((baselineY - absTermBarHeight).toFixed(2));
    return {
      n: s.n,
      xSvg,
      ratioY,
      rootY,
      absTermBarTopY,
      absTermBarHeight,
    };
  });

  const ratioPolylineD = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.xSvg} ${pt.ratioY}`)
    .join(' ');

  const rootPolylineD = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.xSvg} ${pt.rootY}`)
    .join(' ');

  return {
    width,
    height,
    paddingLeft,
    paddingRight,
    paddingTop,
    paddingBottom,
    criticalRhoOneY,
    limitRhoY,
    ratioPolylineD,
    rootPolylineD,
    points,
  };
}

