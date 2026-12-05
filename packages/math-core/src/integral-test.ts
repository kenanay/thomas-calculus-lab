/**
 * Thomas' Calculus 13e — Chapter 10.3: The Integral Test
 * Pure Mathematical Engine for Positive Decreasing Series, The Integral Test (Theorem 9),
 * p-Series Convergence Threshold (p > 1), Integral Remainder Estimate Bounds,
 * and AI Robbins-Monro SGD Step-Size / Power-Law Tail Truncation Bounds.
 *
 * @author Kenan AY
 */

export type IntegralTestModelId =
  | 'p-series'
  | 'atan-cauchy'
  | 'log-harmonic'
  | 'exp-damped';

export interface IntegralTestStepPoint {
  n: number;
  an: number; // a_n = f(n)
  sn: number; // Partial sum s_n = a_1 + ... + a_n
  remLower: number | null; // ∫_{n+1}^∞ f(x) dx
  remUpper: number | null; // ∫_n^∞ f(x) dx
  sumLower: number | null; // s_n + remLower
  sumUpper: number | null; // s_n + remUpper
}

export interface IntegralTestModelDefinition {
  id: IntegralTestModelId;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  seriesLatex: string;
  integralLatex: string;
  remainderLatex: string;
  theoremBadgeTr: string;
  theoremBadgeEn: string;
  defaultParamP: number;
  defaultMaxN: number;
  descriptionTr: string;
  descriptionEn: string;
  evaluateFx: (x: number, p: number) => number;
  evaluateTailIntegral: (lowerX: number, p: number) => number | null; // ∫_{lowerX}^∞ f(x) dx
}

export interface IntegralTestSimulationInput {
  modelId: IntegralTestModelId;
  paramP?: number;
  maxN?: number;
}

export interface IntegralTestSimulationResult {
  modelId: IntegralTestModelId;
  paramP: number;
  maxN: number;
  hypothesesSatisfied: {
    positive: boolean;
    continuous: boolean;
    decreasingFromN: number;
  };
  isConvergent: boolean;
  improperIntegralFrom1: number | null; // ∫_1^∞ f(x) dx if convergent
  partialSumSn: number; // s_N
  remainderLowerBound: number | null; // ∫_{N+1}^∞ f(x) dx
  remainderUpperBound: number | null; // ∫_N^∞ f(x) dx
  sumLowerBound: number | null; // s_N + ∫_{N+1}^∞ f(x) dx
  sumUpperBound: number | null; // s_N + ∫_N^∞ f(x) dx
  sumMidpointEstimate: number | null; // 0.5 * (sumLower + sumUpper)
  steps: IntegralTestStepPoint[];
  aiIntegralBridge: {
    robbinsMonroSumInfinite: boolean; // ∑ η_n = ∞
    robbinsMonroSqSumFinite: boolean; // ∑ η_n^2 < ∞
    robbinsMonroValidSchedule: boolean;
    descriptionTr: string;
    descriptionEn: string;
  };
}

export interface IntegralTestVisualGeometry {
  viewBox: string;
  width: number;
  height: number;
  zeroLinePy: number;
  curvePathD: string;
  boxes: {
    n: number;
    an: number;
    rectX: number;
    rectY: number;
    rectW: number;
    rectH: number;
    dotPx: number;
    dotPy: number;
  }[];
}

export const INTEGRAL_TEST_MODELS: Record<
  IntegralTestModelId,
  IntegralTestModelDefinition
> = {
  'p-series': {
    id: 'p-series',
    titleTr: 'p-Serisi ve Basel Problemi: ∑ 1 / n^p (Thomas 10.3 Örnek 3 & 6)',
    titleEn: 'The p-Series & Basel Problem: ∑ 1 / n^p (Thomas 10.3 Ex. 3 & 6)',
    categoryTr: 'Teorem 9 / p > 1 Yakınsama Eşiği',
    categoryEn: 'Theorem 9 / p > 1 Convergence Threshold',
    seriesLatex: '\\sum_{n=1}^{\\infty} \\frac{1}{n^p}',
    integralLatex: '\\int_{1}^{\\infty} \\frac{1}{x^p}\\,dx = \\frac{1}{p - 1} \\quad (p > 1)',
    remainderLatex: '\\frac{1}{(p-1)(n+1)^{p-1}} \\le R_n \\le \\frac{1}{(p-1)n^{p-1}}',
    theoremBadgeTr: 'p-Serisi Teoremi (p > 1 ⟺ Yakınsak, p ≤ 1 ⟺ Iraksak)',
    theoremBadgeEn: 'p-Series Theorem (p > 1 ⟺ Convergent, p ≤ 1 ⟺ Divergent)',
    defaultParamP: 2.0,
    defaultMaxN: 10,
    descriptionTr:
      'Thomas 10.3 Örnek 3 & 6: f(x) = 1/x^p fonksiyonu p > 0 için pozitif, sürekli ve azalandır. İntegral Testi (Teorem 9) uyarınca seri yalnız ve yalnız p > 1 olduğunda yakınsar. p = 2 (Basel Problemi, S = π²/6 ≈ 1.6449) için integral kalan sınırları 1/(n+1) ≤ R_n ≤ 1/n kıskacını verir.',
    descriptionEn:
      'Thomas 10.3 Example 3 & 6: For p > 0, f(x) = 1/x^p is positive, continuous, and decreasing. By the Integral Test (Theorem 9), the p-series converges if and only if p > 1. For p = 2 (Basel Problem, S = π²/6 ≈ 1.6449), the remainder bounds satisfy 1/(n+1) ≤ R_n ≤ 1/n.',
    evaluateFx: (x: number, p: number) => Math.pow(Math.max(1e-6, x), -p),
    evaluateTailIntegral: (lowerX: number, p: number) => {
      if (p <= 1.0001) return null;
      return 1 / ((p - 1) * Math.pow(lowerX, p - 1));
    },
  },

  'atan-cauchy': {
    id: 'atan-cauchy',
    titleTr: 'Arktanjant Serisi: ∑ 1 / (n² + c²) (Thomas 10.3 Örnek 4)',
    titleEn: 'Arctangent Series: ∑ 1 / (n² + c²) (Thomas 10.3 Ex. 4)',
    categoryTr: 'Teorem 9 / Arktanjant Kuyruk İntegrali',
    categoryEn: 'Theorem 9 / Arctangent Tail Integral',
    seriesLatex: '\\sum_{n=1}^{\\infty} \\frac{1}{n^2 + c^2}',
    integralLatex:
      '\\int_{1}^{\\infty} \\frac{1}{x^2 + c^2}\\,dx = \\frac{1}{c}\\left(\\frac{\\pi}{2} - \\arctan\\frac{1}{c}\\right)',
    remainderLatex:
      '\\frac{1}{c}\\left(\\frac{\\pi}{2} - \\arctan\\frac{n+1}{c}\\right) \\le R_n \\le \\frac{1}{c}\\left(\\frac{\\pi}{2} - \\arctan\\frac{n}{c}\\right)',
    theoremBadgeTr: 'Teorem 9 (Arktanjant İntegrali ile Yakınsak)',
    theoremBadgeEn: 'Theorem 9 (Convergent via Arctangent Integral)',
    defaultParamP: 1.0,
    defaultMaxN: 10,
    descriptionTr:
      'Thomas 10.3 Örnek 4: f(x) = 1/(x² + c²) fonksiyonu x ≥ 1 üzerinde sürekli, pozitif ve azalandır. Has olmayan integrali (1/c)(π/2 - arctan(1/c)) sonlu değerine yakınsadığından seri her c > 0 için yakınsaktır.',
    descriptionEn:
      'Thomas 10.3 Example 4: f(x) = 1/(x² + c²) is continuous, positive, and decreasing on [1, ∞). Because its improper integral converges to (1/c)(π/2 - arctan(1/c)), the series converges for any c > 0.',
    evaluateFx: (x: number, c: number) => {
      const safeC = Math.max(0.2, c);
      return 1 / (x * x + safeC * safeC);
    },
    evaluateTailIntegral: (lowerX: number, c: number) => {
      const safeC = Math.max(0.2, c);
      return (1 / safeC) * (Math.PI / 2 - Math.atan(lowerX / safeC));
    },
  },

  'log-harmonic': {
    id: 'log-harmonic',
    titleTr: 'Logaritmik Seri: ∑ 1 / [(n+1)·ln(n+1)] (Thomas 10.3)',
    titleEn: 'Logarithmic Series: ∑ 1 / [(n+1)·ln(n+1)] (Thomas 10.3)',
    categoryTr: 'Teorem 9 / ln(ln x) Iraksaması',
    categoryEn: 'Theorem 9 / ln(ln x) Divergence',
    seriesLatex: '\\sum_{n=1}^{\\infty} \\frac{1}{(n+1)\\,\\ln(n+1)}',
    integralLatex:
      '\\int_{1}^{\\infty} \\frac{dx}{(x+1)\\,\\ln(x+1)} = \\Big[\\ln(\\ln(x+1))\\Big]_{1}^{\\infty} = \\infty',
    remainderLatex: 'R_n = \\infty \\quad (\\text{Iraksak / Divergent})',
    theoremBadgeTr: 'Teorem 9 (Logaritmik İntegral Iraksaması)',
    theoremBadgeEn: 'Theorem 9 (Logarithmic Integral Divergence)',
    defaultParamP: 1.0,
    defaultMaxN: 10,
    descriptionTr:
      'Thomas 10.3: a_n = 1/[(n+1)ln(n+1)] terimleri harmonik seriden bile hızlı sıfıra gider; ancak u = ln(x+1) değişken değiştirmesiyle has olmayan integral ln(ln(x+1)) → ∞ olduğundan İntegral Testi uyarınca seri ıraksaktır.',
    descriptionEn:
      'Thomas 10.3: Although a_n = 1/[(n+1)ln(n+1)] shrinks faster than 1/n, the substitution u = ln(x+1) shows the improper integral grows as ln(ln(x+1)) → ∞, proving the series diverges.',
    evaluateFx: (x: number) => {
      const xp1 = Math.max(1.5, x + 1);
      return 1 / (xp1 * Math.log(xp1));
    },
    evaluateTailIntegral: () => null,
  },

  'exp-damped': {
    id: 'exp-damped',
    titleTr: 'Üstel Sönümlü Seri: ∑ n·e^(-c·n) (Thomas 10.3 Örnek 5)',
    titleEn: 'Exponentially Damped Series: ∑ n·e^(-c·n) (Thomas 10.3 Ex. 5)',
    categoryTr: 'Teorem 9 / Kısmi İntegrasyon Kuyruğu',
    categoryEn: 'Theorem 9 / Integration by Parts Tail',
    seriesLatex: '\\sum_{n=1}^{\\infty} n e^{-c n} \\quad (c > 0)',
    integralLatex:
      '\\int_{1}^{\\infty} x e^{-c x}\\,dx = \\frac{c + 1}{c^2} e^{-c} < \\infty',
    remainderLatex:
      '\\frac{c(n+1)+1}{c^2} e^{-c(n+1)} \\le R_n \\le \\frac{c n + 1}{c^2} e^{-c n}',
    theoremBadgeTr: 'Teorem 9 (Kısmi İntegrasyon ile Hızlı Yakınsak)',
    theoremBadgeEn: 'Theorem 9 (Rapidly Convergent via Integration by Parts)',
    defaultParamP: 1.0,
    defaultMaxN: 10,
    descriptionTr:
      'Thomas 10.3 Örnek 5: f(x) = x·e^(-cx) fonksiyonu f’(x) = (1 - cx)e^(-cx) < 0 olduğundan x > 1/c için azalandır. Kısmi integrasyonla kuyruk integrali ((cn+1)/c²)e^(-cn) sonlu değerini verir ve seri üstel hızla yakınsar.',
    descriptionEn:
      'Thomas 10.3 Example 5: Since f’(x) = (1 - cx)e^(-cx) < 0 for x > 1/c, f(x) = x·e^(-cx) is decreasing. Integration by parts yields a finite tail integral ((cn+1)/c²)e^(-cn), proving rapid convergence.',
    evaluateFx: (x: number, c: number) => {
      const safeC = Math.max(0.3, c);
      return x * Math.exp(-safeC * x);
    },
    evaluateTailIntegral: (lowerX: number, c: number) => {
      const safeC = Math.max(0.3, c);
      return ((safeC * lowerX + 1) / (safeC * safeC)) * Math.exp(-safeC * lowerX);
    },
  },
};

export function simulateIntegralTest(
  input: IntegralTestSimulationInput
): IntegralTestSimulationResult {
  const model = INTEGRAL_TEST_MODELS[input.modelId] ?? INTEGRAL_TEST_MODELS['p-series'];

  const rawP =
    typeof input.paramP === 'number' && Number.isFinite(input.paramP)
      ? input.paramP
      : model.defaultParamP;
  const paramP = Math.round(Math.max(0.4, Math.min(4.0, rawP)) * 100) / 100;

  const rawMaxN =
    typeof input.maxN === 'number' && Number.isFinite(input.maxN)
      ? Math.round(input.maxN)
      : model.defaultMaxN;
  const maxN = Math.max(4, Math.min(30, rawMaxN));

  const improperRaw = model.evaluateTailIntegral(1, paramP);
  const isConvergent = improperRaw !== null && Number.isFinite(improperRaw);
  const improperIntegralFrom1 =
    isConvergent && improperRaw !== null ? Math.round(improperRaw * 10000) / 10000 : null;

  const steps: IntegralTestStepPoint[] = [];
  let runningSum = 0;

  for (let n = 1; n <= maxN; n++) {
    const an = model.evaluateFx(n, paramP);
    runningSum += an;
    const sn = Math.round(runningSum * 10000) / 10000;

    const tailLower = model.evaluateTailIntegral(n + 1, paramP);
    const tailUpper = model.evaluateTailIntegral(n, paramP);

    const remLower =
      tailLower !== null && Number.isFinite(tailLower)
        ? Math.round(tailLower * 10000) / 10000
        : null;
    const remUpper =
      tailUpper !== null && Number.isFinite(tailUpper)
        ? Math.round(tailUpper * 10000) / 10000
        : null;

    // Use unrounded runningSum + tail for exact bound precision before rounding
    const sumLower =
      tailLower !== null && Number.isFinite(tailLower)
        ? Math.round((runningSum + tailLower) * 10000) / 10000
        : null;
    const sumUpper =
      tailUpper !== null && Number.isFinite(tailUpper)
        ? Math.round((runningSum + tailUpper) * 10000) / 10000
        : null;

    steps.push({
      n,
      an: Math.round(an * 10000) / 10000,
      sn,
      remLower,
      remUpper,
      sumLower,
      sumUpper,
    });
  }

  const lastStep = steps[steps.length - 1];
  const partialSumSn = lastStep ? lastStep.sn : 0;
  const remainderLowerBound = lastStep ? lastStep.remLower : null;
  const remainderUpperBound = lastStep ? lastStep.remUpper : null;
  const sumLowerBound = lastStep ? lastStep.sumLower : null;
  const sumUpperBound = lastStep ? lastStep.sumUpper : null;
  const sumMidpointEstimate =
    sumLowerBound !== null && sumUpperBound !== null
      ? Math.round(((sumLowerBound + sumUpperBound) / 2) * 10000) / 10000
      : null;

  // Robbins-Monro check when learning rate η_n = 1 / n^(paramP / 2) or η_n = 1 / n^p:
  // If we view ∑ 1/n^p as the squared learning rate series ∑ η_n^2 with η_n = n^(-p/2):
  // ∑ η_n = ∑ n^(-p/2) = ∞ requires p/2 <= 1 (p <= 2)
  // ∑ η_n^2 = ∑ n^(-p) < ∞ requires p > 1
  const robbinsMonroSumInfinite = paramP <= 2.0;
  const robbinsMonroSqSumFinite = paramP > 1.0;
  const robbinsMonroValidSchedule = robbinsMonroSumInfinite && robbinsMonroSqSumFinite;

  return {
    modelId: model.id,
    paramP,
    maxN,
    hypothesesSatisfied: {
      positive: true,
      continuous: true,
      decreasingFromN: model.id === 'exp-damped' ? Math.max(1, Math.ceil(1 / paramP)) : 1,
    },
    isConvergent,
    improperIntegralFrom1,
    partialSumSn,
    remainderLowerBound,
    remainderUpperBound,
    sumLowerBound,
    sumUpperBound,
    sumMidpointEstimate,
    steps,
    aiIntegralBridge: {
      robbinsMonroSumInfinite,
      robbinsMonroSqSumFinite,
      robbinsMonroValidSchedule,
      descriptionTr: isConvergent
        ? `İntegral Kalan Kestirimi uyarınca n = ${maxN} adımda kesilen serinin gerçek toplamı S ∈ [${sumLowerBound?.toFixed(4)}, ${sumUpperBound?.toFixed(4)}] aralığındadır (orta nokta tahmini S ≈ ${sumMidpointEstimate?.toFixed(4)}).`
        : `Has olmayan integral ∫₁^∞ f(x) dx = ∞ olduğundan seri ıraksaktır; sonlu adımda kesme hatası üstten sınırlanamaz.`,
      descriptionEn: isConvergent
        ? `By the Integral Test Remainder Estimate at n = ${maxN}, the true infinite sum is trapped in S ∈ [${sumLowerBound?.toFixed(4)}, ${sumUpperBound?.toFixed(4)}] (midpoint estimate S ≈ ${sumMidpointEstimate?.toFixed(4)}).`
        : `Because the improper integral ∫₁^∞ f(x) dx = ∞ diverges, the infinite series diverges and has no finite remainder bound.`,
    },
  };
}

export function buildIntegralTestVisualGeometry(
  result: IntegralTestSimulationResult,
  width = 680,
  height = 340
): IntegralTestVisualGeometry {
  const model = INTEGRAL_TEST_MODELS[result.modelId] ?? INTEGRAL_TEST_MODELS['p-series'];
  const padL = 52;
  const padR = 28;
  const padT = 26;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const xMin = 0.5;
  const xMax = result.maxN + 1.2;

  const y1 = model.evaluateFx(1, result.paramP);
  const yMax = Math.max(0.4, y1 * 1.18);

  const toPx = (x: number) => {
    const ratio = (x - xMin) / Math.max(1e-6, xMax - xMin);
    return Math.round((padL + ratio * plotW) * 100) / 100;
  };

  const toPy = (y: number) => {
    const clamped = Math.max(0, Math.min(yMax, y));
    const ratio = clamped / Math.max(1e-6, yMax);
    return Math.round((padT + plotH * (1 - ratio)) * 100) / 100;
  };

  const zeroLinePy = toPy(0);

  // Continuous curve y = f(x) from x = 0.85 to xMax
  const curveSamples = 80;
  const curvePts: string[] = [];
  for (let i = 0; i <= curveSamples; i++) {
    const x = 0.85 + ((xMax - 0.85) * i) / curveSamples;
    const y = model.evaluateFx(x, result.paramP);
    const px = toPx(x);
    const py = toPy(y);
    curvePts.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
  }
  const curvePathD = curvePts.join(' ');

  // Inscribed / Circumscribed unit-width rectangles on [n, n+1] of height a_n = f(n)
  const boxes = result.steps.map((step) => {
    const xLeft = toPx(step.n);
    const xRight = toPx(step.n + 1);
    const rectW = Math.max(2, Math.round((xRight - xLeft) * 100) / 100);
    const pyTop = toPy(step.an);
    const rectH = Math.max(1.5, Math.round((zeroLinePy - pyTop) * 100) / 100);

    return {
      n: step.n,
      an: step.an,
      rectX: xLeft,
      rectY: pyTop,
      rectW,
      rectH,
      dotPx: xLeft,
      dotPy: pyTop,
    };
  });

  return {
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    zeroLinePy,
    curvePathD,
    boxes,
  };
}

