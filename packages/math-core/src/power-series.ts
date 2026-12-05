/**
 * Thomas' Calculus 13e — Chapter 10.7: Power Series
 * (Kuvvet Serileri, pp. 616–625)
 *
 * Pure mathematical engine separated from presentation.
 * Implements:
 * - Theorem 18 (The Convergence Theorem for Power Series) & Corollary (Three Possibilities):
 *   For ∑_{n=0}^∞ c_n (x - a)^n, either:
 *   (1) There is a finite radius R > 0: converges absolutely for |x - a| < R, diverges for |x - a| > R,
 *       and endpoints x = a ± R are tested separately;
 *   (2) R = ∞: converges absolutely for all real x in (-∞, ∞);
 *   (3) R = 0: converges only at the center x = a.
 * - Theorem 20 (Series Multiplication), Theorem 21 (Term-by-Term Differentiation),
 *   and Theorem 22 (Term-by-Term Integration) inside |x - a| < R.
 *
 * @author Kenan AY
 */

export type PowerSeriesModelId =
  | 'geom-power-series'
  | 'ln-endpoint-asymmetry'
  | 'bessel-infinite-radius'
  | 'factorial-zero-radius';

export type PointConvergenceStatus =
  | 'convergent-absolutely'
  | 'convergent-conditionally'
  | 'divergent';

export type RadiusClassification = 'finite-positive' | 'infinite' | 'zero';

export interface PowerSeriesModelMeta {
  id: PowerSeriesModelId;
  latexSeries: string;
  latexInterval: string;
  titleTr: string;
  titleEn: string;
  categoryTr: string;
  categoryEn: string;
  centerA: number;
  radiusR: number | 'infinity';
  radiusClass: RadiusClassification;
  intervalNotation: string;
  leftEndpointStatus: PointConvergenceStatus | 'not-applicable';
  rightEndpointStatus: PointConvergenceStatus | 'not-applicable';
  defaultX: number;
  minX: number;
  maxX: number;
  stepX: number;
  theoremNoteTr: string;
  theoremNoteEn: string;
}

export interface PowerSeriesStepPoint {
  /** Term index / degree step n in 0..N */
  n: number;
  /** Coefficient c_n */
  cn: number;
  /** Evaluated term u_n(x) = c_n (x - a)^n (or c_n x^{2n} for Bessel J_0) */
  termValue: number;
  /** Partial sum polynomial P_n(x) = ∑_{k=0}^n u_k(x) */
  partialSumPn: number;
  /** Term-by-term derivative partial sum P'_n(x) (Theorem 21) */
  derivativePartialSum: number;
  /** Term-by-term integral partial sum I_n(x) = ∫_0^x P_n(t) dt (Theorem 22) */
  integralPartialSum: number;
  /** Exact truncation error |f(x) - P_n(x)| if convergent at x, else null */
  truncationError: number | null;
}

export interface PowerSeriesSimulationInput {
  modelId: PowerSeriesModelId;
  /** Evaluation point x in [-1.5, 1.5] */
  xValue: number;
  /** Polynomial degree / number of terms N in [2, 16] */
  degreeN: number;
}

export interface PowerSeriesSimulationResult {
  modelId: PowerSeriesModelId;
  centerA: number;
  radiusR: number | 'infinity';
  radiusClass: RadiusClassification;
  intervalNotation: string;
  xValue: number;
  degreeN: number;
  distanceFromCenter: number;
  pointStatus: PointConvergenceStatus;
  isInsideOpenRadius: boolean;
  isConvergentAtX: boolean;
  /** Exact target function value f(x) if series converges at x, else null */
  exactFx: number | null;
  /** Partial sum P_N(x) at degree N */
  partialSumAtN: number;
  /** Truncation error |f(x) - P_N(x)| if convergent, else null */
  truncationErrorAtN: number | null;
  /** Theorem 21 term-by-term derivative partial sum P'_N(x) */
  derivativePartialSumAtN: number;
  /** Exact derivative f'(x) inside |x - a| < R, else null */
  exactDerivativeFx: number | null;
  /** Theorem 22 term-by-term integral partial sum ∫_0^x P_N(t) dt */
  integralPartialSumAtN: number;
  /** Exact definite integral ∫_0^x f(t) dt if valid, else null */
  exactIntegralFx: number | null;
  steps: PowerSeriesStepPoint[];
}

export interface PowerSeriesCurveSample {
  x: number;
  xSvg: number;
  exactY: number | null;
  polyY: number;
}

export interface PowerSeriesVisualGeometry {
  width: number;
  height: number;
  paddingLeft: number;
  paddingRight: number;
  paddingTop: number;
  paddingBottom: number;
  zeroAxisY: number;
  centerAxisX: number;
  /** Shaded convergence interval band [xLeftSvg, xRightSvg] */
  convergenceBandLeftX: number;
  convergenceBandRightX: number;
  /** Selected x marker coordinates */
  markerXSvg: number;
  markerPolyYSvg: number;
  markerExactYSvg: number | null;
  exactCurvePathD: string;
  polyCurvePathD: string;
  samples: PowerSeriesCurveSample[];
}

export const POWER_SERIES_MODELS: Record<PowerSeriesModelId, PowerSeriesModelMeta> = {
  'geom-power-series': {
    id: 'geom-power-series',
    latexSeries:
      '\\sum_{n=0}^{\\infty} x^n = 1 + x + x^2 + \\cdots = \\frac{1}{1 - x}',
    latexInterval:
      'R = 1, \\quad I = (-1, 1), \\quad f\'(x) = \\sum_{n=1}^{\\infty} n x^{n-1} = \\frac{1}{(1-x)^2}, \\quad \\int_0^x f(t)\\,dt = \\sum_{n=0}^{\\infty} \\frac{x^{n+1}}{n+1} = -\\ln(1-x)',
    titleTr: 'Geometrik Kuvvet Serisi: ∑ x^n = 1/(1-x), R = 1, I = (-1, 1) (Teorem 18, 21 & 22)',
    titleEn: 'Geometric Power Series: ∑ x^n = 1/(1-x), R = 1, I = (-1, 1) (Theorems 18, 21 & 22)',
    categoryTr: 'Sonlu Yarıçap R = 1 / Açık Aralık (-1, 1) / Terim Terim Türev & İntegral',
    categoryEn: 'Finite Radius R = 1 / Open Interval (-1, 1) / Term-by-Term Calculus',
    centerA: 0,
    radiusR: 1,
    radiusClass: 'finite-positive',
    intervalNotation: '(-1, 1)',
    leftEndpointStatus: 'divergent',
    rightEndpointStatus: 'divergent',
    defaultX: 0.5,
    minX: -1.3,
    maxX: 1.3,
    stepX: 0.05,
    theoremNoteTr:
      'Thomas 10.7 Denklem 2 & Örnek 5–6 (s. 616, 621–622): |x| < 1 için ∑ x^n = 1/(1-x) mutlak yakınsar, |x| ≥ 1 için ıraksar (R = 1, I = (-1, 1)). Teorem 21 ile terim terim türevi ∑ n x^(n-1) = 1/(1-x)² ve Teorem 22 ile terim terim integrali ∑ x^(n+1)/(n+1) = -ln(1-x) aynı R = 1 yakınsama yarıçapını korur.',
    theoremNoteEn:
      'Thomas 10.7 Eq. 2 & Examples 5–6 (pp. 616, 621–622): For |x| < 1, ∑ x^n = 1/(1-x) converges absolutely and diverges for |x| ≥ 1 (R = 1, I = (-1, 1)). By Theorem 21 its term-by-term derivative ∑ n x^(n-1) = 1/(1-x)² and by Theorem 22 its integral ∑ x^(n+1)/(n+1) = -ln(1-x) share the exact same radius R = 1.',
  },
  'ln-endpoint-asymmetry': {
    id: 'ln-endpoint-asymmetry',
    latexSeries:
      '\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1} x^n}{n} = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots = \\ln(1 + x)',
    latexInterval:
      'R = 1, \\quad I = (-1, 1] \\quad (x = -1: \\text{Iraksak}, \\; x = +1: \\text{Koşullu Yakınsak } \\ln 2)',
    titleTr: 'Logaritmik Kuvvet Serisi: ∑ (-1)^(n-1) x^n / n = ln(1+x), I = (-1, 1] (Örnek 7)',
    titleEn: 'Logarithmic Power Series: ∑ (-1)^(n-1) x^n / n = ln(1+x), I = (-1, 1] (Example 7)',
    categoryTr: 'Uç Nokta Asimetrisi: Sol Açık (-1), Sağ Kapalı (+1] (Teorem 22)',
    categoryEn: 'Endpoint Asymmetry: Left Open (-1), Right Closed (+1] (Theorem 22)',
    centerA: 0,
    radiusR: 1,
    radiusClass: 'finite-positive',
    intervalNotation: '(-1, 1]',
    leftEndpointStatus: 'divergent',
    rightEndpointStatus: 'convergent-conditionally',
    defaultX: 0.5,
    minX: -1.3,
    maxX: 1.3,
    stepX: 0.05,
    theoremNoteTr:
      'Thomas 10.7 Örnek 7 (s. 622): 1/(1+t) = ∑ (-1)^n t^n serisinin [0, x] üzerinde Teorem 22 ile terim terim integrallenmesiyle elde edilir. R = 1 yarıçapı değişmez ancak x = +1 sağ uç noktasında Alternanslı Harmonik Seri ∑ (-1)^(n-1)/n = ln 2 sayesinde koşullu yakınsama kazanılır: I = (-1, 1].',
    theoremNoteEn:
      'Thomas 10.7 Example 7 (p. 622): Obtained by integrating 1/(1+t) = ∑ (-1)^n t^n term by term over [0, x] via Theorem 22. Radius R = 1 is preserved, while the right endpoint x = +1 gains conditional convergence via the Alternating Harmonic Series ∑ (-1)^(n-1)/n = ln 2: I = (-1, 1].',
  },
  'bessel-infinite-radius': {
    id: 'bessel-infinite-radius',
    latexSeries:
      'J_0(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{2^{2n}(n!)^2} = 1 - \\frac{x^2}{4} + \\frac{x^4}{64} - \\frac{x^6}{2304} + \\cdots',
    latexInterval:
      'R = \\infty, \\quad I = (-\\infty, \\infty) \\quad (\\forall x \\in \\mathbb{R} \\text{ için Mutlak Yakınsak})',
    titleTr: '0. Mertebe Bessel Serisi J_0(x): ∑ (-1)^n x^(2n) / (2^(2n)(n!)²), R = ∞ (Örnek 3)',
    titleEn: 'Bessel Function Series J_0(x): ∑ (-1)^n x^(2n) / (2^(2n)(n!)²), R = ∞ (Example 3)',
    categoryTr: 'Sonsuz Yakınsama Yarıçapı R = ∞ / Tüm Gerçek Sayılar (-∞, ∞)',
    categoryEn: 'Infinite Radius R = ∞ / All Real Numbers (-∞, ∞)',
    centerA: 0,
    radiusR: 'infinity',
    radiusClass: 'infinite',
    intervalNotation: '(-∞, ∞)',
    leftEndpointStatus: 'not-applicable',
    rightEndpointStatus: 'not-applicable',
    defaultX: 1.0,
    minX: -1.5,
    maxX: 1.5,
    stepX: 0.05,
    theoremNoteTr:
      'Thomas 10.7 Örnek 3 (s. 619): Oran Testi ile |u_{n+1}/u_n| = x² / (4(n+1)²) → 0 < 1 limiti her gerçek x sayısı için sağlandığından yakınsama yarıçapı R = ∞ olur ve seri (-∞, ∞) üzerinde her yerde mutlak yakınsar.',
    theoremNoteEn:
      'Thomas 10.7 Example 3 (p. 619): By the Ratio Test, |u_{n+1}/u_n| = x² / (4(n+1)²) → 0 < 1 holds for every real x, so the radius of convergence is R = ∞ and the series converges absolutely on (-∞, ∞).',
  },
  'factorial-zero-radius': {
    id: 'factorial-zero-radius',
    latexSeries:
      '\\sum_{n=0}^{\\infty} n!\\,x^n = 1 + x + 2!\\,x^2 + 3!\\,x^3 + 4!\\,x^4 + \\cdots',
    latexInterval:
      'R = 0, \\quad I = \\{0\\} \\quad (\\text{Yalnızca merkez } x = 0 \\text{ noktasında yakınsar})',
    titleTr: 'Faktöriyel Kuvvet Serisi: ∑ n! x^n, R = 0, I = {0} (Örnek 2c)',
    titleEn: 'Factorial Power Series: ∑ n! x^n, R = 0, I = {0} (Example 2c)',
    categoryTr: 'Sıfır Yakınsama Yarıçapı R = 0 / Tek Nokta {0}',
    categoryEn: 'Zero Radius R = 0 / Single Point {0}',
    centerA: 0,
    radiusR: 0,
    radiusClass: 'zero',
    intervalNotation: '{0}',
    leftEndpointStatus: 'not-applicable',
    rightEndpointStatus: 'not-applicable',
    defaultX: 0.25,
    minX: -1.0,
    maxX: 1.0,
    stepX: 0.05,
    theoremNoteTr:
      'Thomas 10.7 Örnek 2c (s. 618): x ≠ 0 olan herhangi bir noktada Oran Testi |u_{n+1}/u_n| = (n+1)|x| → ∞ verir. Dolayısıyla seri x = 0 dışında her yerde ıraksar; yakınsama yarıçapı R = 0 ve yakınsama kümesi tek noktalı {0} kümesidir.',
    theoremNoteEn:
      'Thomas 10.7 Example 2c (p. 618): For any x ≠ 0, the Ratio Test gives |u_{n+1}/u_n| = (n+1)|x| → ∞. Thus the series diverges everywhere except x = 0; its radius of convergence is R = 0 and its interval is {0}.',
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
 * High-precision reference evaluator for Bessel J_0(x), J'_0(x), and ∫_0^x J_0(t) dt
 * using 25 terms of the rapidly convergent alternating series.
 */
function evaluateBesselJ0Exact(x: number): {
  fx: number;
  dfx: number;
  ifx: number;
} {
  let fx = 0;
  let dfx = 0;
  let ifx = 0;
  let fact = 1;
  for (let n = 0; n <= 22; n++) {
    if (n > 0) fact *= n;
    const sign = n % 2 === 0 ? 1 : -1;
    const denom = Math.pow(2, 2 * n) * fact * fact;
    const coeff = sign / denom;
    fx += coeff * Math.pow(x, 2 * n);
    if (n >= 1) {
      dfx += coeff * (2 * n) * Math.pow(x, 2 * n - 1);
    }
    ifx += (coeff * Math.pow(x, 2 * n + 1)) / (2 * n + 1);
  }
  return { fx, dfx, ifx };
}

/**
 * Evaluates the point convergence status of a power series model at x.
 */
export function classifyPowerSeriesPoint(
  modelId: PowerSeriesModelId,
  x: number
): {
  pointStatus: PointConvergenceStatus;
  isInsideOpenRadius: boolean;
  isConvergentAtX: boolean;
} {
  const eps = 1e-9;
  if (modelId === 'bessel-infinite-radius') {
    return {
      pointStatus: 'convergent-absolutely',
      isInsideOpenRadius: true,
      isConvergentAtX: true,
    };
  }
  if (modelId === 'factorial-zero-radius') {
    const isZero = Math.abs(x) < eps;
    return {
      pointStatus: isZero ? 'convergent-absolutely' : 'divergent',
      isInsideOpenRadius: false,
      isConvergentAtX: isZero,
    };
  }
  if (modelId === 'geom-power-series') {
    const inside = Math.abs(x) < 1 - eps;
    return {
      pointStatus: inside ? 'convergent-absolutely' : 'divergent',
      isInsideOpenRadius: inside,
      isConvergentAtX: inside,
    };
  }
  // ln-endpoint-asymmetry: I = (-1, 1]
  if (Math.abs(x) < 1 - eps) {
    return {
      pointStatus: 'convergent-absolutely',
      isInsideOpenRadius: true,
      isConvergentAtX: true,
    };
  }
  if (Math.abs(x - 1) <= eps) {
    return {
      pointStatus: 'convergent-conditionally',
      isInsideOpenRadius: false,
      isConvergentAtX: true,
    };
  }
  return {
    pointStatus: 'divergent',
    isInsideOpenRadius: false,
    isConvergentAtX: false,
  };
}

/**
 * Evaluates exact target function f(x), derivative f'(x), and integral ∫_0^x f(t) dt
 * when the series converges at x.
 */
export function evaluateExactPowerSeriesTarget(
  modelId: PowerSeriesModelId,
  x: number
): {
  exactFx: number | null;
  exactDerivativeFx: number | null;
  exactIntegralFx: number | null;
} {
  const { isInsideOpenRadius, isConvergentAtX } = classifyPowerSeriesPoint(modelId, x);
  if (!isConvergentAtX) {
    return {
      exactFx: null,
      exactDerivativeFx: null,
      exactIntegralFx: null,
    };
  }

  if (modelId === 'geom-power-series') {
    const oneMinusX = 1 - x;
    return {
      exactFx: 1 / oneMinusX,
      exactDerivativeFx: 1 / (oneMinusX * oneMinusX),
      exactIntegralFx: -Math.log(oneMinusX),
    };
  }

  if (modelId === 'ln-endpoint-asymmetry') {
    const onePlusX = 1 + x;
    return {
      exactFx: Math.log(onePlusX),
      // Theorem 21: derivative series ∑ (-1)^(n-1) x^(n-1) only converges on open (-1, 1)
      exactDerivativeFx: isInsideOpenRadius ? 1 / onePlusX : null,
      exactIntegralFx: onePlusX * Math.log(onePlusX) - x,
    };
  }

  if (modelId === 'bessel-infinite-radius') {
    const { fx, dfx, ifx } = evaluateBesselJ0Exact(x);
    return {
      exactFx: fx,
      exactDerivativeFx: dfx,
      exactIntegralFx: ifx,
    };
  }

  // factorial-zero-radius at x = 0
  return {
    exactFx: 1,
    exactDerivativeFx: null,
    exactIntegralFx: 0,
  };
}

/**
 * Evaluates a single step n of the power series and its term-by-term derivative/integral.
 */
function evaluateStepTerm(
  modelId: PowerSeriesModelId,
  n: number,
  x: number
): {
  cn: number;
  termValue: number;
  derivTermValue: number;
  integTermValue: number;
} {
  if (modelId === 'geom-power-series') {
    const cn = 1;
    const termValue = Math.pow(x, n);
    const derivTermValue = n >= 1 ? n * Math.pow(x, n - 1) : 0;
    const integTermValue = Math.pow(x, n + 1) / (n + 1);
    return { cn, termValue, derivTermValue, integTermValue };
  }

  if (modelId === 'ln-endpoint-asymmetry') {
    if (n === 0) {
      return { cn: 0, termValue: 0, derivTermValue: 0, integTermValue: 0 };
    }
    const sign = n % 2 === 1 ? 1 : -1;
    const cn = sign / n;
    const termValue = cn * Math.pow(x, n);
    const derivTermValue = sign * Math.pow(x, n - 1);
    const integTermValue = (cn * Math.pow(x, n + 1)) / (n + 1);
    return { cn, termValue, derivTermValue, integTermValue };
  }

  if (modelId === 'bessel-infinite-radius') {
    const sign = n % 2 === 0 ? 1 : -1;
    const factN = factorial(n);
    const cn = sign / (Math.pow(2, 2 * n) * factN * factN);
    const termValue = cn * Math.pow(x, 2 * n);
    const derivTermValue = n >= 1 ? cn * (2 * n) * Math.pow(x, 2 * n - 1) : 0;
    const integTermValue = (cn * Math.pow(x, 2 * n + 1)) / (2 * n + 1);
    return { cn, termValue, derivTermValue, integTermValue };
  }

  // factorial-zero-radius: ∑ n! x^n
  const cn = factorial(n);
  const termValue = n === 0 ? 1 : cn * Math.pow(x, n);
  const derivTermValue = n >= 1 ? cn * n * Math.pow(x, n - 1) : 0;
  const integTermValue = (cn * Math.pow(x, n + 1)) / (n + 1);
  return { cn, termValue, derivTermValue, integTermValue };
}

/**
 * Evaluates the partial sum polynomial P_N(x) directly at any x.
 */
export function evaluatePowerSeriesPolynomial(
  modelId: PowerSeriesModelId,
  degreeN: number,
  x: number
): number {
  let sum = 0;
  for (let n = 0; n <= degreeN; n++) {
    sum += evaluateStepTerm(modelId, n, x).termValue;
  }
  return sum;
}

/**
 * Runs the pure mathematical simulation for Thomas 10.7 Power Series.
 */
export function simulatePowerSeries(
  input: PowerSeriesSimulationInput
): PowerSeriesSimulationResult {
  const meta =
    POWER_SERIES_MODELS[input.modelId] ?? POWER_SERIES_MODELS['geom-power-series'];
  const xValue = Number(
    clamp(input.xValue, meta.minX, meta.maxX).toFixed(4)
  );
  const degreeN = Math.round(clamp(input.degreeN, 2, 16));

  const distanceFromCenter = Math.abs(xValue - meta.centerA);
  const { pointStatus, isInsideOpenRadius, isConvergentAtX } =
    classifyPowerSeriesPoint(meta.id, xValue);
  const { exactFx, exactDerivativeFx, exactIntegralFx } =
    evaluateExactPowerSeriesTarget(meta.id, xValue);

  const steps: PowerSeriesStepPoint[] = [];
  let runningPn = 0;
  let runningDeriv = 0;
  let runningInteg = 0;

  for (let n = 0; n <= degreeN; n++) {
    const { cn, termValue, derivTermValue, integTermValue } = evaluateStepTerm(
      meta.id,
      n,
      xValue
    );
    runningPn += termValue;
    runningDeriv += derivTermValue;
    runningInteg += integTermValue;

    const truncationError =
      exactFx !== null ? Math.abs(exactFx - runningPn) : null;

    steps.push({
      n,
      cn,
      termValue,
      partialSumPn: runningPn,
      derivativePartialSum: runningDeriv,
      integralPartialSum: runningInteg,
      truncationError,
    });
  }

  const lastStep = steps[steps.length - 1]!;

  return {
    modelId: meta.id,
    centerA: meta.centerA,
    radiusR: meta.radiusR,
    radiusClass: meta.radiusClass,
    intervalNotation: meta.intervalNotation,
    xValue,
    degreeN,
    distanceFromCenter,
    pointStatus,
    isInsideOpenRadius,
    isConvergentAtX,
    exactFx,
    partialSumAtN: lastStep.partialSumPn,
    truncationErrorAtN: lastStep.truncationError,
    derivativePartialSumAtN: lastStep.derivativePartialSum,
    exactDerivativeFx,
    integralPartialSumAtN: lastStep.integralPartialSum,
    exactIntegralFx,
    steps,
  };
}

/**
 * Builds deterministic SVG coordinate geometry comparing the exact function f(x),
 * the degree-N power series polynomial P_N(x), and the radius of convergence (-R, R).
 */
export function buildPowerSeriesVisualGeometry(
  result: PowerSeriesSimulationResult,
  width = 640,
  height = 280
): PowerSeriesVisualGeometry {
  const paddingLeft = 52;
  const paddingRight = 24;
  const paddingTop = 24;
  const paddingBottom = 34;

  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;

  const xMin = -1.5;
  const xMax = 1.5;
  const yMin = -2.2;
  const yMax = 3.6;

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
  const centerAxisX = mapX(result.centerA);

  let convergenceBandLeftX = centerAxisX;
  let convergenceBandRightX = centerAxisX;
  if (result.radiusR === 'infinity') {
    convergenceBandLeftX = mapX(xMin);
    convergenceBandRightX = mapX(xMax);
  } else if (result.radiusR > 0) {
    convergenceBandLeftX = mapX(result.centerA - result.radiusR);
    convergenceBandRightX = mapX(result.centerA + result.radiusR);
  }

  const sampleCount = 60;
  const samples: PowerSeriesCurveSample[] = [];
  const exactSegments: string[] = [];
  const polySegments: string[] = [];
  let inExactSegment = false;

  for (let i = 0; i <= sampleCount; i++) {
    const x = Number((xMin + (i / sampleCount) * (xMax - xMin)).toFixed(4));
    const xSvg = mapX(x);
    const polyVal = evaluatePowerSeriesPolynomial(
      result.modelId,
      result.degreeN,
      x
    );
    const polyY = mapY(polyVal);
    polySegments.push(`${i === 0 ? 'M' : 'L'} ${xSvg} ${polyY}`);

    const { exactFx } = evaluateExactPowerSeriesTarget(result.modelId, x);
    let exactY: number | null = null;
    if (exactFx !== null && Number.isFinite(exactFx) && exactFx >= yMin - 1 && exactFx <= yMax + 1) {
      exactY = mapY(exactFx);
      exactSegments.push(`${inExactSegment ? 'L' : 'M'} ${xSvg} ${exactY}`);
      inExactSegment = true;
    } else {
      inExactSegment = false;
    }

    samples.push({
      x,
      xSvg,
      exactY,
      polyY,
    });
  }

  const markerXSvg = mapX(result.xValue);
  const markerPolyYSvg = mapY(result.partialSumAtN);
  const markerExactYSvg =
    result.exactFx !== null ? mapY(result.exactFx) : null;

  return {
    width,
    height,
    paddingLeft,
    paddingRight,
    paddingTop,
    paddingBottom,
    zeroAxisY,
    centerAxisX,
    convergenceBandLeftX,
    convergenceBandRightX,
    markerXSvg,
    markerPolyYSvg,
    markerExactYSvg,
    exactCurvePathD: exactSegments.join(' '),
    polyCurvePathD: polySegments.join(' '),
    samples,
  };
}

