/**
 * Thomas' Calculus 13e — Chapter 10.8: Taylor and Maclaurin Series
 * (Taylor ve Maclaurin Serileri, pp. 626–630)
 *
 * Pure mathematical engine separated from presentation.
 * Implements:
 * - Series Representations (p. 626): c_k = f^{(k)}(a) / k!
 * - Taylor Series at x = a and Maclaurin Series at a = 0 (p. 627):
 *   ∑_{k=0}^∞ [f^{(k)}(a) / k!] (x - a)^k
 * - Taylor Polynomial of Order n (p. 628):
 *   P_n(x) = ∑_{k=0}^n [f^{(k)}(a) / k!] (x - a)^k
 *   including the distinction between order n and polynomial degree (Example 3, cos x).
 *
 * @author Kenan AY
 */

export type TaylorMaclaurinModelId =
  | 'maclaurin-exp'
  | 'maclaurin-sin'
  | 'maclaurin-cos'
  | 'shifted-taylor-invx';

export interface TaylorMaclaurinModelMeta {
  id: TaylorMaclaurinModelId;
  latexFunction: string;
  latexSeries: string;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  centerA: number;
  intervalNotation: string;
  defaultX: number;
  minX: number;
  maxX: number;
  stepX: number;
  plotXMin: number;
  plotXMax: number;
  plotYMin: number;
  plotYMax: number;
  theoremNoteTr: string;
  theoremNoteEn: string;
}

export interface TaylorOrderStepPoint {
  /** Order step k in 0..n */
  k: number;
  /** k-th derivative evaluated at center a: f^{(k)}(a) */
  derivativeAtA: number;
  /** Factorial k! */
  factorialK: number;
  /** Taylor coefficient c_k = f^{(k)}(a) / k! */
  ck: number;
  /** Evaluated term c_k (x - a)^k */
  termValue: number;
  /** Taylor polynomial of order k: P_k(x) = ∑_{j=0}^k c_j (x - a)^j */
  polynomialPk: number;
  /** Actual algebraic degree of P_k(x) (highest j <= k with c_j != 0) */
  actualDegree: number;
  /** Exact absolute approximation error |f(x) - P_k(x)| */
  absError: number;
}

export interface TaylorMaclaurinSimulationInput {
  modelId: TaylorMaclaurinModelId;
  /** Evaluation point x */
  xValue: number;
  /** Taylor polynomial order n in [1, 12] */
  orderN: number;
}

export interface TaylorMaclaurinSimulationResult {
  modelId: TaylorMaclaurinModelId;
  centerA: number;
  intervalNotation: string;
  xValue: number;
  orderN: number;
  /** Actual algebraic degree of P_n(x) (may be n - 1 when f^{(n)}(a) = 0, as in cos x / sin x) */
  actualDegreeAtN: number;
  /** Exact target function value f(x) */
  exactFx: number;
  /** Taylor polynomial value P_n(x) */
  polynomialAtN: number;
  /** Absolute approximation error |f(x) - P_n(x)| */
  absErrorAtN: number;
  /** Value of first derivative at center f'(a) matched by P'_n(a) */
  firstDerivativeAtA: number;
  /** Value of second derivative at center f''(a) matched by P''_n(a) */
  secondDerivativeAtA: number;
  steps: TaylorOrderStepPoint[];
}

export interface TaylorCurveSample {
  x: number;
  xSvg: number;
  exactY: number;
  polyY: number;
  absError: number;
}

export interface TaylorMaclaurinVisualGeometry {
  width: number;
  height: number;
  paddingLeft: number;
  paddingRight: number;
  paddingTop: number;
  paddingBottom: number;
  zeroAxisY: number;
  centerAxisX: number;
  markerXSvg: number;
  markerExactYSvg: number;
  markerPolyYSvg: number;
  exactCurvePathD: string;
  polyCurvePathD: string;
  samples: TaylorCurveSample[];
}

export const TAYLOR_MACLAURIN_MODELS: Record<
  TaylorMaclaurinModelId,
  TaylorMaclaurinModelMeta
> = {
  'maclaurin-exp': {
    id: 'maclaurin-exp',
    latexFunction: 'f(x) = e^x \\quad (a = 0)',
    latexSeries:
      'e^x = \\sum_{k=0}^{\\infty} \\frac{x^k}{k!} = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots + \\frac{x^n}{n!} + \\cdots',
    titleTr: 'Üstel Maclaurin Serisi: f(x) = e^x, a = 0 (Örnek 2, s. 628)',
    titleEn: 'Exponential Maclaurin Series: f(x) = e^x, a = 0 (Example 2, p. 628)',
    categoryTr: 'Maclaurin Serisi (a = 0) / Her k İçin f^(k)(0) = 1',
    categoryEn: 'Maclaurin Series (a = 0) / All Derivatives f^(k)(0) = 1',
    centerA: 0,
    intervalNotation: '(-∞, ∞)',
    defaultX: 1.0,
    minX: -2.0,
    maxX: 2.0,
    stepX: 0.1,
    plotXMin: -2.2,
    plotXMax: 2.2,
    plotYMin: -0.5,
    plotYMax: 8.0,
    theoremNoteTr:
      'Thomas 10.8 Örnek 2 (s. 628): f(x) = e^x fonksiyonunun her mertebeden türevi f^(k)(x) = e^x olduğundan a = 0 merkezinde f^(k)(0) = 1 olur ve n. mertebe Maclaurin polinomu P_n(x) = 1 + x + x²/2! + ... + x^n/n! biçimini alır.',
    theoremNoteEn:
      'Thomas 10.8 Example 2 (p. 628): Since every derivative of f(x) = e^x is f^(k)(x) = e^x, at a = 0 we have f^(k)(0) = 1, giving the order-n Maclaurin polynomial P_n(x) = 1 + x + x²/2! + ... + x^n/n!.',
  },
  'maclaurin-sin': {
    id: 'maclaurin-sin',
    latexFunction: 'f(x) = \\sin x \\quad (a = 0)',
    latexSeries:
      '\\sin x = \\sum_{m=0}^{\\infty} \\frac{(-1)^m x^{2m+1}}{(2m+1)!} = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\frac{x^7}{7!} + \\cdots',
    titleTr: 'Sinüs Maclaurin Serisi: f(x) = sin x, a = 0 (Tek Kuvvetler, s. 628)',
    titleEn: 'Sine Maclaurin Series: f(x) = sin x, a = 0 (Odd Powers, p. 628)',
    categoryTr: 'Maclaurin Serisi (a = 0) / Tek Terimler x - x³/3! + x⁵/5!',
    categoryEn: 'Maclaurin Series (a = 0) / Odd Powers x - x³/3! + x⁵/5!',
    centerA: 0,
    intervalNotation: '(-∞, ∞)',
    defaultX: 1.0,
    minX: -3.0,
    maxX: 3.0,
    stepX: 0.1,
    plotXMin: -3.2,
    plotXMax: 3.2,
    plotYMin: -2.0,
    plotYMax: 2.0,
    theoremNoteTr:
      'Thomas 10.8 (s. 628): f(x) = sin x için a = 0 noktasında çift türevler f^(2m)(0) = 0 ve tek türevler f^(2m+1)(0) = (-1)^m olduğundan Maclaurin serisi yalnız tek dereceli terimler içerir. Mertebe n arttıkça P_n(x) sinüs dalgasına sarılır.',
    theoremNoteEn:
      'Thomas 10.8 (p. 628): For f(x) = sin x at a = 0, even derivatives vanish f^(2m)(0) = 0 while odd derivatives cycle f^(2m+1)(0) = (-1)^m, so the Maclaurin series contains only odd powers of x.',
  },
  'maclaurin-cos': {
    id: 'maclaurin-cos',
    latexFunction: 'f(x) = \\cos x \\quad (a = 0)',
    latexSeries:
      '\\cos x = \\sum_{m=0}^{\\infty} \\frac{(-1)^m x^{2m}}{(2m)!} = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\frac{x^6}{6!} + \\cdots',
    titleTr: 'Kosinüs Maclaurin Serisi & Mertebe/Derece Ayrımı: f(x) = cos x (Örnek 3, s. 628)',
    titleEn: 'Cosine Maclaurin Series & Order vs. Degree: f(x) = cos x (Example 3, p. 628)',
    categoryTr: 'Mertebe vs Derece (Örnek 3): P_{2m}(x) = P_{2m+1}(x)',
    categoryEn: 'Order vs. Degree (Example 3): P_{2m}(x) = P_{2m+1}(x)',
    centerA: 0,
    intervalNotation: '(-∞, ∞)',
    defaultX: 1.0,
    minX: -3.0,
    maxX: 3.0,
    stepX: 0.1,
    plotXMin: -3.2,
    plotXMax: 3.2,
    plotYMin: -2.0,
    plotYMax: 2.0,
    theoremNoteTr:
      'Thomas 10.8 Örnek 3 (s. 628–629): f(x) = cos x için a = 0’da tek mertebeli türevler sıfır olduğundan P_{2m}(x) ile P_{2m+1}(x) aynı polinomdur! Yani P_{2m+1}(x) polinomunun cebirsel DERECESİ 2m iken Taylor MERTEBESİ 2m+1’dir.',
    theoremNoteEn:
      'Thomas 10.8 Example 3 (pp. 628–629): Because odd derivatives of cos x at a = 0 are zero, P_{2m}(x) and P_{2m+1}(x) are identical! Thus P_{2m+1}(x) has algebraic DEGREE 2m but Taylor ORDER 2m+1.',
  },
  'shifted-taylor-invx': {
    id: 'shifted-taylor-invx',
    latexFunction: 'f(x) = \\frac{1}{x} \\quad (a = 2)',
    latexSeries:
      '\\frac{1}{x} = \\sum_{k=0}^{\\infty} \\frac{(-1)^k}{2^{k+1}}(x - 2)^k = \\frac{1}{2} - \\frac{x - 2}{2^2} + \\frac{(x - 2)^2}{2^3} - \\cdots \\quad (0 < x < 4)',
    titleTr: 'Kaydırılmış Merkezli Taylor Serisi: f(x) = 1/x, a = 2 (Örnek 1, s. 627)',
    titleEn: 'Shifted-Center Taylor Series: f(x) = 1/x, a = 2 (Example 1, p. 627)',
    categoryTr: 'x = a = 2 Merkezli Taylor Serisi / I = (0, 4)',
    categoryEn: 'Taylor Series Centered at a = 2 / I = (0, 4)',
    centerA: 2,
    intervalNotation: '(0, 4)',
    defaultX: 2.5,
    minX: 0.5,
    maxX: 3.5,
    stepX: 0.1,
    plotXMin: 0.3,
    plotXMax: 3.9,
    plotYMin: -0.2,
    plotYMax: 2.5,
    theoremNoteTr:
      'Thomas 10.8 Örnek 1 (s. 627): f(x) = 1/x fonksiyonunun a = 2 noktasındaki k. türevi f^(k)(2) = (-1)^k k! / 2^(k+1) olduğundan Taylor katsayısı c_k = (-1)^k / 2^(k+1) olur. Seri |x - 2| < 2 ⟺ (0, 4) açık aralığında 1/x’e yakınsar.',
    theoremNoteEn:
      'Thomas 10.8 Example 1 (p. 627): For f(x) = 1/x at a = 2, the k-th derivative is f^(k)(2) = (-1)^k k! / 2^(k+1), giving c_k = (-1)^k / 2^(k+1). The Taylor series converges to 1/x on |x - 2| < 2 ⟺ (0, 4).',
  },
};

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

function factorial(n: number): number {
  let res = 1;
  for (let k = 2; k <= n; k++) {
    res *= k;
  }
  return res;
}

/**
 * Evaluates the exact function f(x) for the given canonical Taylor/Maclaurin model.
 */
export function evaluateTaylorTargetFunction(
  modelId: TaylorMaclaurinModelId,
  x: number
): number {
  if (modelId === 'maclaurin-exp') {
    return Math.exp(x);
  }
  if (modelId === 'maclaurin-sin') {
    return Math.sin(x);
  }
  if (modelId === 'maclaurin-cos') {
    return Math.cos(x);
  }
  // shifted-taylor-invx: f(x) = 1 / x (for x > 0)
  return 1 / Math.max(0.05, x);
}

/**
 * Evaluates the k-th derivative f^{(k)}(a) and Taylor coefficient c_k = f^{(k)}(a)/k!
 * at the model's expansion center a.
 */
export function evaluateTaylorCoefficientAtOrder(
  modelId: TaylorMaclaurinModelId,
  k: number
): {
  derivativeAtA: number;
  factorialK: number;
  ck: number;
} {
  const factK = factorial(k);

  if (modelId === 'maclaurin-exp') {
    const derivativeAtA = 1;
    return {
      derivativeAtA,
      factorialK: factK,
      ck: 1 / factK,
    };
  }

  if (modelId === 'maclaurin-sin') {
    // k = 0 -> 0, k = 1 -> 1, k = 2 -> 0, k = 3 -> -1
    const mod4 = k % 4;
    const derivativeAtA = mod4 === 1 ? 1 : mod4 === 3 ? -1 : 0;
    return {
      derivativeAtA,
      factorialK: factK,
      ck: derivativeAtA / factK,
    };
  }

  if (modelId === 'maclaurin-cos') {
    // k = 0 -> 1, k = 1 -> 0, k = 2 -> -1, k = 3 -> 0
    const mod4 = k % 4;
    const derivativeAtA = mod4 === 0 ? 1 : mod4 === 2 ? -1 : 0;
    return {
      derivativeAtA,
      factorialK: factK,
      ck: derivativeAtA / factK,
    };
  }

  // shifted-taylor-invx at a = 2: f^{(k)}(2) = (-1)^k k! / 2^{k+1}
  const sign = k % 2 === 0 ? 1 : -1;
  const ck = sign / Math.pow(2, k + 1);
  const derivativeAtA = ck * factK;
  return {
    derivativeAtA,
    factorialK: factK,
    ck,
  };
}

/**
 * Evaluates the order-n Taylor polynomial P_n(x) directly at any x.
 */
export function evaluateTaylorPolynomialAtX(
  modelId: TaylorMaclaurinModelId,
  orderN: number,
  x: number
): number {
  const meta =
    TAYLOR_MACLAURIN_MODELS[modelId] ?? TAYLOR_MACLAURIN_MODELS['maclaurin-exp'];
  const dx = x - meta.centerA;
  let sum = 0;
  for (let k = 0; k <= orderN; k++) {
    const { ck } = evaluateTaylorCoefficientAtOrder(meta.id, k);
    sum += ck * Math.pow(dx, k);
  }
  return sum;
}

/**
 * Runs the pure mathematical simulation for Thomas 10.8 Taylor and Maclaurin Series.
 */
export function simulateTaylorMaclaurin(
  input: TaylorMaclaurinSimulationInput
): TaylorMaclaurinSimulationResult {
  const meta =
    TAYLOR_MACLAURIN_MODELS[input.modelId] ??
    TAYLOR_MACLAURIN_MODELS['maclaurin-exp'];
  const xValue = Number(
    clamp(input.xValue, meta.minX, meta.maxX).toFixed(4)
  );
  const orderN = Math.round(clamp(input.orderN, 1, 12));

  const exactFx = evaluateTaylorTargetFunction(meta.id, xValue);
  const dx = xValue - meta.centerA;

  const steps: TaylorOrderStepPoint[] = [];
  let runningPk = 0;
  let runningDegree = 0;

  for (let k = 0; k <= orderN; k++) {
    const { derivativeAtA, factorialK, ck } = evaluateTaylorCoefficientAtOrder(
      meta.id,
      k
    );
    if (Math.abs(ck) > 0 && k > runningDegree) {
      runningDegree = k;
    }
    const termValue = ck * Math.pow(dx, k);
    runningPk += termValue;
    const absError = Math.abs(exactFx - runningPk);

    steps.push({
      k,
      derivativeAtA,
      factorialK,
      ck,
      termValue,
      polynomialPk: runningPk,
      actualDegree: runningDegree,
      absError,
    });
  }

  const lastStep = steps[steps.length - 1]!;
  const d1 = evaluateTaylorCoefficientAtOrder(meta.id, 1).derivativeAtA;
  const d2 = evaluateTaylorCoefficientAtOrder(meta.id, 2).derivativeAtA;

  return {
    modelId: meta.id,
    centerA: meta.centerA,
    intervalNotation: meta.intervalNotation,
    xValue,
    orderN,
    actualDegreeAtN: lastStep.actualDegree,
    exactFx,
    polynomialAtN: lastStep.polynomialPk,
    absErrorAtN: lastStep.absError,
    firstDerivativeAtA: d1,
    secondDerivativeAtA: d2,
    steps,
  };
}

/**
 * Builds deterministic SVG coordinate geometry comparing target function f(x)
 * and order-n Taylor polynomial P_n(x) across the model domain.
 */
export function buildTaylorMaclaurinVisualGeometry(
  result: TaylorMaclaurinSimulationResult,
  width = 640,
  height = 280
): TaylorMaclaurinVisualGeometry {
  const meta = TAYLOR_MACLAURIN_MODELS[result.modelId];
  const paddingLeft = 52;
  const paddingRight = 24;
  const paddingTop = 24;
  const paddingBottom = 34;

  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;

  const xMin = meta.plotXMin;
  const xMax = meta.plotXMax;
  const yMin = meta.plotYMin;
  const yMax = meta.plotYMax;

  const mapX = (x: number): number => {
    const t = (clamp(x, xMin, xMax) - xMin) / (xMax - xMin);
    return Number((paddingLeft + t * plotWidth).toFixed(2));
  };

  const mapY = (y: number): number => {
    const clampedY = clamp(y, yMin, yMax);
    const t = (clampedY - yMin) / (yMax - yMin);
    return Number((paddingTop + (1 - t) * plotHeight).toFixed(2));
  };

  const zeroAxisY = mapY(0);
  const centerAxisX = mapX(meta.centerA);

  const sampleCount = 64;
  const samples: TaylorCurveSample[] = [];
  const exactSegments: string[] = [];
  const polySegments: string[] = [];

  for (let i = 0; i <= sampleCount; i++) {
    const x = Number((xMin + (i / sampleCount) * (xMax - xMin)).toFixed(4));
    const xSvg = mapX(x);
    const exactVal = evaluateTaylorTargetFunction(meta.id, x);
    const polyVal = evaluateTaylorPolynomialAtX(meta.id, result.orderN, x);
    const exactY = mapY(exactVal);
    const polyY = mapY(polyVal);

    exactSegments.push(`${i === 0 ? 'M' : 'L'} ${xSvg} ${exactY}`);
    polySegments.push(`${i === 0 ? 'M' : 'L'} ${xSvg} ${polyY}`);

    samples.push({
      x,
      xSvg,
      exactY,
      polyY,
      absError: Math.abs(exactVal - polyVal),
    });
  }

  const markerXSvg = mapX(result.xValue);
  const markerExactYSvg = mapY(result.exactFx);
  const markerPolyYSvg = mapY(result.polynomialAtN);

  return {
    width,
    height,
    paddingLeft,
    paddingRight,
    paddingTop,
    paddingBottom,
    zeroAxisY,
    centerAxisX,
    markerXSvg,
    markerExactYSvg,
    markerPolyYSvg,
    exactCurvePathD: exactSegments.join(' '),
    polyCurvePathD: polySegments.join(' '),
    samples,
  };
}

