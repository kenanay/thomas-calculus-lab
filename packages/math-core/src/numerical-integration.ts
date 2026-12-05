/**
 * Thomas' Calculus 13e — Chapter 8.7
 * Numerical Integration: Trapezoidal and Simpson's Rules
 *
 * Implements pure mathematical functions for:
 * - Trapezoidal Rule (T_n)
 * - Simpson's 1/3 Rule (S_n, n even)
 * - Midpoint Rule (M_n)
 * - Error bounds calculation (|E_T| <= M_2*(b-a)^3/(12*n^2), |E_S| <= M_4*(b-a)^5/(180*n^4))
 * - Log-log convergence analysis
 * - SVG visualization coordinates for trapezoids and parabolic strips
 *
 * Developer: Kenan AY
 */

export type NumericalIntegrationModelId =
  | 'reciprocal-function'
  | 'trigonometric-sine'
  | 'gaussian-error'
  | 'cubic-polynomial-exact';

export interface NumericalIntegrationModel {
  id: NumericalIntegrationModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  defaultA: number;
  defaultB: number;
  defaultN: number;
  minN: number;
  maxN: number;
  exactValue: number;
  hasExactClosedForm: boolean;
  m2Bound: number; // max |f''(x)| on default [a, b]
  m4Bound: number; // max |f^(4)(x)| on default [a, b]
  descriptionTr: string;
  descriptionEn: string;
}

export const NUMERICAL_INTEGRATION_MODELS: Record<NumericalIntegrationModelId, NumericalIntegrationModel> = {
  'reciprocal-function': {
    id: 'reciprocal-function',
    nameTr: 'Ters Orantı Fonksiyonu: 1/x (Thomas Örnek 1)',
    nameEn: 'Reciprocal Function: 1/x (Thomas Example 1)',
    formulaLatex: '\\int_1^2 \\frac{1}{x} \\, dx = \\ln 2 \\approx 0.693147',
    defaultA: 1,
    defaultB: 2,
    defaultN: 4,
    minN: 2,
    maxN: 50,
    exactValue: Math.LN2, // 0.6931471805599453
    hasExactClosedForm: true,
    m2Bound: 2, // |f''(1)| = 2/1^3 = 2
    m4Bound: 24, // |f^(4)(1)| = 24/1^5 = 24
    descriptionTr: 'Thomas s. 495 Örnek 1. n=4 için Trapez T_4 ≈ 0.697025 ve Simpson S_4 ≈ 0.693254 hesaplanır.',
    descriptionEn: 'Thomas p. 495 Example 1. For n=4, Trapezoidal T_4 ≈ 0.697025 and Simpson S_4 ≈ 0.693254.'
  },
  'trigonometric-sine': {
    id: 'trigonometric-sine',
    nameTr: 'Trigonometrik Sinüs: sin(x)',
    nameEn: 'Trigonometric Sine: sin(x)',
    formulaLatex: '\\int_0^\\pi \\sin x \\, dx = 2.0',
    defaultA: 0,
    defaultB: Math.PI,
    defaultN: 4,
    minN: 2,
    maxN: 50,
    exactValue: 2.0,
    hasExactClosedForm: true,
    m2Bound: 1.0, // |-sin(pi/2)| = 1
    m4Bound: 1.0, // |sin(pi/2)| = 1
    descriptionTr: '[0, π] aralığında tam integral 2.0\'dir. Salınımlı periyodik fonksiyonlarda Simpson O(h⁴) üstünlüğünü kanıtlar.',
    descriptionEn: 'On [0, π] the exact integral is 2.0. Demonstrates Simpson O(h⁴) superiority on smooth oscillatory curves.'
  },
  'gaussian-error': {
    id: 'gaussian-error',
    nameTr: 'Gauss Hata Fonksiyonu Çekirdeği: e^(-x²)',
    nameEn: 'Gaussian Error Function Kernel: e^(-x²)',
    formulaLatex: '\\int_0^1 e^{-x^2} \\, dx \\approx 0.746824',
    defaultA: 0,
    defaultB: 1,
    defaultN: 4,
    minN: 2,
    maxN: 50,
    // erf(1) * sqrt(pi) / 2 = 0.746824132812427
    exactValue: 0.746824132812427,
    hasExactClosedForm: false, // Elementary antiderivative does not exist
    m2Bound: 2.0, // |(4x^2 - 2)e^(-x^2)| max at x=0 is 2
    m4Bound: 12.0, // |(16x^4 - 48x^2 + 12)e^(-x^2)| max at x=0 is 12
    descriptionTr: 'Temel ters türevi bulunmayan klasik Gauss integrali. Sayısal integrasyon bu tip fonksiyonlar için kaçınılmazdır.',
    descriptionEn: 'Classic Gaussian integral without elementary antiderivative. Numerical integration is indispensable here.'
  },
  'cubic-polynomial-exact': {
    id: 'cubic-polynomial-exact',
    nameTr: 'Kübik Polinom ve Simpson Kesinliği: x³ - 2x² + 3',
    nameEn: 'Cubic Polynomial and Simpson Exactness: x³ - 2x² + 3',
    formulaLatex: '\\int_0^2 (x^3 - 2x^2 + 3) \\, dx = \\frac{14}{3} \\approx 4.666667',
    defaultA: 0,
    defaultB: 2,
    defaultN: 2,
    minN: 2,
    maxN: 50,
    exactValue: 14 / 3, // 4.666666666666667
    hasExactClosedForm: true,
    m2Bound: 8.0, // |6x - 4| on [0, 2] max is |6(2) - 4| = 8
    m4Bound: 0.0, // f^(4)(x) = 0 everywhere
    descriptionTr: 'Simpson kuralı derecesi <= 3 olan tüm polinomları SIFIR hatayla entegre eder (f^(4) ≡ 0). n=2 bile tam sonucu verir!',
    descriptionEn: 'Simpson\'s rule integrates any polynomial of degree <= 3 with ZERO error (f^(4) ≡ 0). Even n=2 gives exact result!'
  }
};

/**
 * Evaluates the integrand f(x) for a given model.
 */
export function evaluateNumericalIntegrand(modelId: NumericalIntegrationModelId, x: number): number {
  switch (modelId) {
    case 'reciprocal-function':
      if (Math.abs(x) < 1e-12) return 1e12;
      return 1 / x;
    case 'trigonometric-sine':
      return Math.sin(x);
    case 'gaussian-error':
      return Math.exp(-x * x);
    case 'cubic-polynomial-exact':
      return x * x * x - 2 * x * x + 3;
    default:
      return 0;
  }
}

/**
 * Computes Trapezoidal Rule:
 * T_n = (h / 2) * [f(x_0) + 2*f(x_1) + ... + 2*f(x_{n-1}) + f(x_n)]
 */
export function computeTrapezoidalRule(
  modelId: NumericalIntegrationModelId,
  a: number,
  b: number,
  n: number
): { value: number; h: number; xPoints: number[]; yPoints: number[] } {
  const safeN = Math.max(1, Math.round(n));
  const h = (b - a) / safeN;
  const xPoints: number[] = [];
  const yPoints: number[] = [];

  for (let i = 0; i <= safeN; i++) {
    const x = a + i * h;
    xPoints.push(x);
    yPoints.push(evaluateNumericalIntegrand(modelId, x));
  }

  const y0Val = yPoints[0] ?? 0;
  const ynVal = yPoints[safeN] ?? 0;
  let sum = y0Val + ynVal;
  for (let i = 1; i < safeN; i++) {
    sum += 2 * (yPoints[i] ?? 0);
  }

  const value = (h / 2) * sum;
  return { value, h, xPoints, yPoints };
}

/**
 * Computes Simpson's 1/3 Rule:
 * S_n = (h / 3) * [f(x_0) + 4*f(x_1) + 2*f(x_2) + 4*f(x_3) + ... + 4*f(x_{n-1}) + f(x_n)]
 * Enforces safeN to be an even integer >= 2.
 */
export function computeSimpsonsRule(
  modelId: NumericalIntegrationModelId,
  a: number,
  b: number,
  n: number
): { value: number; h: number; evenN: number; xPoints: number[]; yPoints: number[] } {
  let evenN = Math.max(2, Math.round(n));
  if (evenN % 2 !== 0) {
    evenN += 1;
  }

  const h = (b - a) / evenN;
  const xPoints: number[] = [];
  const yPoints: number[] = [];

  for (let i = 0; i <= evenN; i++) {
    const x = a + i * h;
    xPoints.push(x);
    yPoints.push(evaluateNumericalIntegrand(modelId, x));
  }

  const y0Val = yPoints[0] ?? 0;
  const ynVal = yPoints[evenN] ?? 0;
  let sum = y0Val + ynVal;
  for (let i = 1; i < evenN; i++) {
    const weight = i % 2 === 1 ? 4 : 2;
    sum += weight * (yPoints[i] ?? 0);
  }

  const value = (h / 3) * sum;
  return { value, h, evenN, xPoints, yPoints };
}

/**
 * Computes Midpoint Rule:
 * M_n = h * sum_{i=1}^n f( (x_{i-1} + x_i) / 2 )
 */
export function computeMidpointRule(
  modelId: NumericalIntegrationModelId,
  a: number,
  b: number,
  n: number
): { value: number; h: number; midPoints: number[]; midValues: number[] } {
  const safeN = Math.max(1, Math.round(n));
  const h = (b - a) / safeN;
  const midPoints: number[] = [];
  const midValues: number[] = [];

  let sum = 0;
  for (let i = 0; i < safeN; i++) {
    const m = a + (i + 0.5) * h;
    const fm = evaluateNumericalIntegrand(modelId, m);
    midPoints.push(m);
    midValues.push(fm);
    sum += fm;
  }

  const value = h * sum;
  return { value, h, midPoints, midValues };
}

/**
 * Theoretical Error Bounds according to Thomas 8.7:
 * |E_T| <= (b - a)^3 / (12 * n^2) * M_2
 * |E_S| <= (b - a)^5 / (180 * n^4) * M_4
 * |E_M| <= (b - a)^3 / (24 * n^2) * M_2
 */
export function calculateTheoreticalErrorBounds(
  modelId: NumericalIntegrationModelId,
  a: number,
  b: number,
  n: number
): { trapezoidBound: number; simpsonBound: number; midpointBound: number } {
  const model = NUMERICAL_INTEGRATION_MODELS[modelId];
  const safeN = Math.max(1, n);
  const evenN = safeN % 2 === 0 ? safeN : safeN + 1;
  const interval = Math.abs(b - a);

  const trapezoidBound = (Math.pow(interval, 3) / (12 * safeN * safeN)) * model.m2Bound;
  const midpointBound = (Math.pow(interval, 3) / (24 * safeN * safeN)) * model.m2Bound;
  const simpsonBound = (Math.pow(interval, 5) / (180 * Math.pow(evenN, 4))) * model.m4Bound;

  return { trapezoidBound, simpsonBound, midpointBound };
}

export interface ConvergenceDataPoint {
  n: number;
  h: number;
  trapezoidVal: number;
  trapezoidError: number;
  simpsonVal: number;
  simpsonError: number;
  midpointVal: number;
  midpointError: number;
}

/**
 * Generates convergence error data across multiple n values (e.g. n = 2, 4, 8, 16, 32)
 * for log-log error-convergence slope visualization.
 */
export function generateConvergenceSeries(
  modelId: NumericalIntegrationModelId,
  a: number,
  b: number,
  nValues: number[] = [2, 4, 8, 16, 32]
): ConvergenceDataPoint[] {
  const exact = NUMERICAL_INTEGRATION_MODELS[modelId].exactValue;

  return nValues.map((n) => {
    const t = computeTrapezoidalRule(modelId, a, b, n);
    const s = computeSimpsonsRule(modelId, a, b, n);
    const m = computeMidpointRule(modelId, a, b, n);

    return {
      n,
      h: (b - a) / n,
      trapezoidVal: t.value,
      trapezoidError: Math.abs(t.value - exact),
      simpsonVal: s.value,
      simpsonError: Math.abs(s.value - exact),
      midpointVal: m.value,
      midpointError: Math.abs(m.value - exact)
    };
  });
}

export interface TrapezoidPolygon {
  index: number;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  pointsSvg: string; // "x0,0 x0,y0 x1,y1 x1,0" in domain coordinates
}

export interface ParabolicStrip {
  index: number;
  xStart: number;
  xMid: number;
  xEnd: number;
  arcPoints: { x: number; y: number }[];
}

/**
 * Calculates geometric shapes for SVG rendering.
 */
export function generateVisualGeometry(
  modelId: NumericalIntegrationModelId,
  a: number,
  b: number,
  n: number
): {
  curvePoints: { x: number; y: number }[];
  trapezoids: TrapezoidPolygon[];
  parabolicStrips: ParabolicStrip[];
  minY: number;
  maxY: number;
} {
  const curvePoints: { x: number; y: number }[] = [];
  const numSamples = 200;
  let minY = 0;
  let maxY = 1;

  for (let i = 0; i <= numSamples; i++) {
    const x = a + (i / numSamples) * (b - a);
    const y = evaluateNumericalIntegrand(modelId, x);
    curvePoints.push({ x, y });
    if (y > maxY) maxY = y;
    if (y < minY) minY = y;
  }
  // add 15% top margin
  maxY = maxY > 0 ? maxY * 1.15 : 1;

  // Trapezoids
  const { xPoints, yPoints } = computeTrapezoidalRule(modelId, a, b, n);
  const trapezoids: TrapezoidPolygon[] = [];
  for (let i = 0; i < xPoints.length - 1; i++) {
    const x0 = xPoints[i] ?? 0;
    const x1 = xPoints[i + 1] ?? 0;
    const y0 = yPoints[i] ?? 0;
    const y1 = yPoints[i + 1] ?? 0;
    trapezoids.push({
      index: i,
      x0,
      x1,
      y0,
      y1,
      pointsSvg: `${x0},0 ${x0},${y0} ${x1},${y1} ${x1},0`
    });
  }

  // Parabolic strips (pairs of intervals for Simpson)
  const evenN = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / evenN;
  const parabolicStrips: ParabolicStrip[] = [];

  for (let k = 0; k < evenN; k += 2) {
    const x0 = a + k * h;
    const x1 = a + (k + 1) * h;
    const x2 = a + (k + 2) * h;
    const y0 = evaluateNumericalIntegrand(modelId, x0);
    const y1 = evaluateNumericalIntegrand(modelId, x1);
    const y2 = evaluateNumericalIntegrand(modelId, x2);

    // Quadratic interpolant passing through (x0, y0), (x1, y1), (x2, y2)
    // Using standard Lagrange or centered form: t in [-h, h]
    // p(t) = y1 + (y2 - y0)/(2h)*t + (y2 - 2y1 + y0)/(2h^2)*t^2
    const arcSamples = 10;
    const arcPoints: { x: number; y: number }[] = [];
    for (let s = 0; s <= arcSamples; s++) {
      const frac = s / arcSamples; // 0 to 1
      const x = x0 + frac * (2 * h);
      const t = x - x1; // in [-h, h]
      const p = y1 + ((y2 - y0) / (2 * h)) * t + ((y2 - 2 * y1 + y0) / (2 * h * h)) * t * t;
      arcPoints.push({ x, y: p });
    }

    parabolicStrips.push({
      index: k / 2,
      xStart: x0,
      xMid: x1,
      xEnd: x2,
      arcPoints
    });
  }

  return { curvePoints, trapezoids, parabolicStrips, minY, maxY };
}

export interface NumericalIntegrationState {
  modelId: NumericalIntegrationModelId;
  a: number;
  b: number;
  n: number;
  evenN: number;
  exactValue: number;
  trapezoid: {
    value: number;
    error: number;
    bound: number;
  };
  simpson: {
    value: number;
    error: number;
    bound: number;
  };
  midpoint: {
    value: number;
    error: number;
    bound: number;
  };
  convergenceData: ConvergenceDataPoint[];
}

/**
 * Calculates complete state for reactive studio UI.
 */
export function calculateNumericalIntegrationState(
  modelId: NumericalIntegrationModelId,
  a: number,
  b: number,
  n: number
): NumericalIntegrationState {
  const model = NUMERICAL_INTEGRATION_MODELS[modelId];
  const exact = model.exactValue;

  const tRes = computeTrapezoidalRule(modelId, a, b, n);
  const sRes = computeSimpsonsRule(modelId, a, b, n);
  const mRes = computeMidpointRule(modelId, a, b, n);
  const bounds = calculateTheoreticalErrorBounds(modelId, a, b, n);
  const convergenceData = generateConvergenceSeries(modelId, a, b);

  return {
    modelId,
    a,
    b,
    n,
    evenN: sRes.evenN,
    exactValue: exact,
    trapezoid: {
      value: tRes.value,
      error: Math.abs(tRes.value - exact),
      bound: bounds.trapezoidBound
    },
    simpson: {
      value: sRes.value,
      error: Math.abs(sRes.value - exact),
      bound: bounds.simpsonBound
    },
    midpoint: {
      value: mRes.value,
      error: Math.abs(mRes.value - exact),
      bound: bounds.midpointBound
    },
    convergenceData
  };
}
