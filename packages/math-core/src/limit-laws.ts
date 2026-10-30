/**
 * Thomas' Calculus 13e Chapter 2.2
 * Limit of a Function and Limit Laws (Bir Fonksiyonun Limiti ve Limit Yasaları)
 *
 * Core mathematical engine for:
 * - Two-sided limits: left-hand approach (x -> c-) and right-hand approach (x -> c+)
 * - Removable discontinuities (holes at x = c) where function is undefined but limit exists
 * - Limit Laws: Sum, Difference, Product, Quotient, Power/Root
 * - The Sandwich / Squeeze Theorem: g(x) <= f(x) <= h(x) => lim f(x) = L
 * - Scientific / AI numerical stability: Rationalization vs naive float catastrophic cancellation
 */

import type {Point2D} from './index';

export type LimitModelId =
  | 'rational-hole'
  | 'conjugate-cancellation'
  | 'squeeze-sinc'
  | 'polynomial-limits';

export type ApproachingPoint = Readonly<{
  delta: number;
  xLeft: number;
  yLeft: number | null;
  xRight: number;
  yRight: number | null;
}>;

export type LimitModelInfo = Readonly<{
  id: LimitModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  targetC: number;
  analyticLimit: number;
  hasHole: boolean;
  xRange: readonly [number, number];
  yRange: readonly [number, number];
  fn: (x: number) => number | null;
  fnStabilized?: (x: number) => number;
  lowerBoundFn?: (x: number) => number;
  upperBoundFn?: (x: number) => number;
}>;

export const LIMIT_CATALOG: Readonly<Record<LimitModelId, LimitModelInfo>> = {
  'rational-hole': {
    id: 'rational-hole',
    nameTr: 'Rasyonel Fonksiyon Deliği: f(x) = (x² - 1) / (x - 1)',
    nameEn: 'Rational Function with Hole: f(x) = (x² - 1) / (x - 1)',
    formulaLatex: 'f(x) = \\frac{x^2 - 1}{x - 1} \\quad (x \\ne 1)',
    targetC: 1.0,
    analyticLimit: 2.0,
    hasHole: true,
    xRange: [-1.0, 3.0],
    yRange: [0.0, 4.0],
    fn: (x: number) => (Math.abs(x - 1.0) < 1e-12 ? null : (x * x - 1) / (x - 1)),
    fnStabilized: (x: number) => x + 1
  },
  'conjugate-cancellation': {
    id: 'conjugate-cancellation',
    nameTr: 'Eşlenik ve Kayan Nokta Tuzağı (Thomas s. 69): f(x) = (√(x²+100) - 10) / x²',
    nameEn: 'Conjugate & Float Cancellation (Thomas p. 69): f(x) = (√(x²+100) - 10) / x²',
    formulaLatex: 'f(x) = \\frac{\\sqrt{x^2 + 100} - 10}{x^2}',
    targetC: 0.0,
    analyticLimit: 0.05, // 1/20
    hasHole: true,
    xRange: [-2.0, 2.0],
    yRange: [-0.01, 0.08],
    fn: (x: number) => {
      if (Math.abs(x) < 1e-12) return null;
      return (Math.sqrt(x * x + 100) - 10) / (x * x);
    },
    fnStabilized: (x: number) => 1 / (Math.sqrt(x * x + 100) + 10)
  },
  'squeeze-sinc': {
    id: 'squeeze-sinc',
    nameTr: 'Sıkıştırma (Sandwich) Teoremi: 1 - x²/6 ≤ (sin x)/x ≤ 1',
    nameEn: 'Squeeze (Sandwich) Theorem: 1 - x²/6 ≤ (sin x)/x ≤ 1',
    formulaLatex: 'f(x) = \\frac{\\sin(x)}{x} \\quad (x \\ne 0)',
    targetC: 0.0,
    analyticLimit: 1.0,
    hasHole: true,
    xRange: [-3.0, 3.0],
    yRange: [0.5, 1.2],
    fn: (x: number) => (Math.abs(x) < 1e-12 ? null : Math.sin(x) / x),
    fnStabilized: (x: number) => (Math.abs(x) < 1e-12 ? 1.0 : Math.sin(x) / x),
    lowerBoundFn: (x: number) => 1 - (x * x) / 6,
    upperBoundFn: () => 1.0
  },
  'polynomial-limits': {
    id: 'polynomial-limits',
    nameTr: 'Limit Yasaları: f(x) = 2x + 1 ve g(x) = x² - 3 (x → 2)',
    nameEn: 'Limit Laws: f(x) = 2x + 1 and g(x) = x² - 3 (x → 2)',
    formulaLatex: 'f(x) = 2x + 1, \\quad g(x) = x^2 - 3',
    targetC: 2.0,
    analyticLimit: 5.0,
    hasHole: false,
    xRange: [0.0, 4.0],
    yRange: [-1.0, 9.0],
    fn: (x: number) => 2 * x + 1
  }
};

export const DEFAULT_DELTAS: readonly number[] = [0.1, 0.01, 0.001, 0.0001, 1e-5];

/**
 * Generates approaching table values from both left (c - delta) and right (c + delta).
 */
export function generateApproachingTable(
  modelId: LimitModelId,
  c: number,
  deltas: readonly number[] = DEFAULT_DELTAS
): readonly ApproachingPoint[] {
  const model = LIMIT_CATALOG[modelId];

  return deltas.map((delta) => {
    const xLeft = c - delta;
    const xRight = c + delta;

    const yLeft = model.fn(xLeft);
    const yRight = model.fn(xRight);

    return {
      delta,
      xLeft,
      yLeft,
      xRight,
      yRight
    };
  });
}

export type LimitLawsResult = Readonly<{
  c: number;
  fLimit: number;
  gLimit: number;
  sumLimit: number;
  diffLimit: number;
  constantMultipleLimit: number; // k = 3
  productLimit: number;
  quotientLimit: number | null; // null if gLimit == 0
  powerLimit: number; // f(x)^2
}>;

/**
 * Evaluates the 6 fundamental limit laws for f(x) = 2x + 1 and g(x) = x^2 - 3 at x -> c.
 */
export function evaluateLimitLaws(c: number): LimitLawsResult {
  const fLimit = 2 * c + 1;
  const gLimit = c * c - 3;

  const sumLimit = fLimit + gLimit;
  const diffLimit = fLimit - gLimit;
  const constantMultipleLimit = 3 * fLimit;
  const productLimit = fLimit * gLimit;
  const quotientLimit = Math.abs(gLimit) < 1e-12 ? null : fLimit / gLimit;
  const powerLimit = fLimit * fLimit;

  return {
    c,
    fLimit,
    gLimit,
    sumLimit,
    diffLimit,
    constantMultipleLimit,
    productLimit,
    quotientLimit,
    powerLimit
  };
}

export type SqueezePoint = Readonly<{
  x: number;
  lower: number;
  middle: number | null;
  upper: number;
  gap: number;
  isSqueezed: boolean;
}>;

/**
 * Evaluates the Squeeze Theorem for g(x) <= f(x) <= h(x) around x = 0.
 */
export function evaluateSqueezePoint(x: number): SqueezePoint {
  const lower = 1 - (x * x) / 6;
  const upper = 1.0;
  const middle = Math.abs(x) < 1e-12 ? null : Math.sin(x) / x;
  const gap = upper - lower;
  const isSqueezed = gap < 0.05;

  return {
    x,
    lower,
    middle,
    upper,
    gap,
    isSqueezed
  };
}

export type NumericalStabilityComparison = Readonly<{
  x: number;
  naiveValue: number;
  stabilizedValue: number;
  analyticLimit: number;
  naiveError: number;
  stabilizedError: number;
  hasSufferedCancellation: boolean;
  explanationTr: string;
  explanationEn: string;
}>;

/**
 * Evaluates naive floating-point vs stabilized algebraic conjugate form
 * for f(x) = (sqrt(x^2 + 100) - 10) / x^2 (Thomas 13e, p. 69).
 */
export function compareNumericalStability(x: number): NumericalStabilityComparison {
  const analyticLimit = 0.05; // 1/20

  const naive = (Math.sqrt(x * x + 100) - 10) / (x * x);
  const stabilized = 1 / (Math.sqrt(x * x + 100) + 10);

  const naiveError = Math.abs(naive - analyticLimit);
  const stabilizedError = Math.abs(stabilized - analyticLimit);

  // When x <= 1e-6, naive float formula collapses to 0 or gives huge errors!
  const hasSufferedCancellation = Math.abs(x) <= 1e-6 || naive === 0 || !Number.isFinite(naive);

  const explanationTr = hasSufferedCancellation
    ? `DİKKAT: x = ${x.toExponential(1)} seviyesinde (√(x²+100) - 10) çıkarma işlemi float mantis bitlerini sıfırlamış ve naive formül ${naive.toFixed(6)} sonucuna çökerek %100 hata üretmiştir! Stabil eşlenik formu ise tam ${stabilized.toFixed(6)} değerini korumaktadır.`
    : `x = ${x.toFixed(4)} için naive hesap (${naive.toFixed(6)}) ile stabil eşlenik hesabı (${stabilized.toFixed(6)}) henüz yakındır. x küçüldükçe naive hesap çökecektir.`;

  const explanationEn = hasSufferedCancellation
    ? `WARNING: At x = ${x.toExponential(1)}, the subtraction (√(x²+100) - 10) causes catastrophic cancellation, collapsing the naive formula to ${naive.toFixed(6)} (100% error)! The stabilized conjugate form maintains exactly ${stabilized.toFixed(6)}.`
    : `At x = ${x.toFixed(4)}, naive (${naive.toFixed(6)}) and stabilized (${stabilized.toFixed(6)}) formulas agree. As x shrinks, naive arithmetic will collapse.`;

  return {
    x,
    naiveValue: naive,
    stabilizedValue: stabilized,
    analyticLimit,
    naiveError,
    stabilizedError,
    hasSufferedCancellation,
    explanationTr,
    explanationEn
  };
}

/**
 * Samples curve points for SVG graphing.
 */
export function sampleLimitModelPoints(
  modelId: LimitModelId,
  xMin: number,
  xMax: number,
  samples: number = 140
): Readonly<{
  curve: readonly Point2D[];
  lower?: readonly Point2D[];
  upper?: readonly Point2D[];
  hole?: Point2D;
}> {
  const model = LIMIT_CATALOG[modelId];
  const step = (xMax - xMin) / (samples - 1);

  const curve: Point2D[] = [];
  const lower: Point2D[] = [];
  const upper: Point2D[] = [];

  for (let i = 0; i < samples; i++) {
    const x = xMin + i * step;

    // Evaluate main curve
    const y = model.fn(x);
    if (y !== null && Number.isFinite(y)) {
      curve.push({x, y});
    }

    // If squeeze model, evaluate bounds
    if (model.lowerBoundFn) {
      lower.push({x, y: model.lowerBoundFn(x)});
    }
    if (model.upperBoundFn) {
      upper.push({x, y: model.upperBoundFn(x)});
    }
  }

  const hole = model.hasHole
    ? {x: model.targetC, y: model.analyticLimit}
    : undefined;

  return {
    curve,
    lower: model.lowerBoundFn ? lower : undefined,
    upper: model.upperBoundFn ? upper : undefined,
    hole
  };
}
