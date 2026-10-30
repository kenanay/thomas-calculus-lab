/**
 * Thomas' Calculus 13e Chapter 2.5
 * Continuity (Süreklilik)
 *
 * Core mathematical engine for:
 * - 3-Condition Continuity Test at a point c:
 *     1. f(c) is defined (c is in domain of f)
 *     2. lim_{x -> c} f(x) exists (lim_{x -> c-} f(x) = lim_{x -> c+} f(x) = L)
 *     3. lim_{x -> c} f(x) = f(c)
 * - Discontinuity taxonomy:
 *     - Removable (kaldırılabilir delik süreksizliği)
 *     - Jump (sıçrama süreksizliği)
 *     - Infinite (sonsuz süreksizlik)
 * - Thomas 13e Theorem 11: Intermediate Value Theorem (IVT / Ara Değer Teoremi)
 *     If f is continuous on [a, b], and y0 is between f(a) and f(b), then there exists c in [a, b] such that f(c) = y0.
 *     Root finding via Bisection method.
 * - AI & Deep Learning bridge: Why continuity is mandatory for gradient descent,
 *   smooth surrogate functions (Sigmoid / Softplus vs hard step Heaviside), and temperature scaling.
 */

import type {Point2D} from './index';

export type ContinuityModelId =
  | 'removable-hole'
  | 'jump-piecewise'
  | 'infinite-asymptote'
  | 'ivt-polynomial'
  | 'smooth-sigmoid';

export type DiscontinuityType = 'none' | 'removable' | 'jump' | 'infinite' | 'essential';

export type ContinuityModelInfo = Readonly<{
  id: ContinuityModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  defaultC: number;
  domain: readonly [number, number];
  xRange: readonly [number, number];
  yRange: readonly [number, number];
  defaultFc: number | null;
  fn: (x: number, customFc?: number | null) => number | null;
  analyticLeftLimit: number | null;
  analyticRightLimit: number | null;
  hasRemovableHole: boolean;
}>;

export const CONTINUITY_CATALOG: Readonly<Record<ContinuityModelId, ContinuityModelInfo>> = {
  'removable-hole': {
    id: 'removable-hole',
    nameTr: 'Kaldırılabilir Delik Modeli: f(x) = (x² - 1) / (x - 1)',
    nameEn: 'Removable Discontinuity Model: f(x) = (x² - 1) / (x - 1)',
    formulaLatex: 'f(x) = \\begin{cases} \\frac{x^2 - 1}{x - 1}, & x \\ne 1 \\\\ f(1), & x = 1 \\end{cases}',
    defaultC: 1.0,
    domain: [-1.0, 3.5],
    xRange: [-1.0, 3.5],
    yRange: [-0.5, 5.0],
    defaultFc: null, // by default undefined, can be set to 4 or 2
    fn: (x: number, customFc: number | null = null) => {
      if (Math.abs(x - 1.0) < 1e-11) {
        return customFc;
      }
      return (x * x - 1.0) / (x - 1.0);
    },
    analyticLeftLimit: 2.0,
    analyticRightLimit: 2.0,
    hasRemovableHole: true
  },
  'jump-piecewise': {
    id: 'jump-piecewise',
    nameTr: 'Sıçrama Süreksizliği: Parçalı Polinom',
    nameEn: 'Jump Discontinuity: Piecewise Polynomial',
    formulaLatex: 'f(x) = \\begin{cases} 2 - x^2, & x < 1 \\\\ x + 1, & x \\ge 1 \\end{cases}',
    defaultC: 1.0,
    domain: [-1.5, 3.0],
    xRange: [-1.5, 3.0],
    yRange: [-0.5, 4.5],
    defaultFc: 2.0, // f(1) = 1 + 1 = 2
    fn: (x: number) => (x < 1.0 ? 2.0 - x * x : x + 1.0),
    analyticLeftLimit: 1.0,
    analyticRightLimit: 2.0,
    hasRemovableHole: false
  },
  'infinite-asymptote': {
    id: 'infinite-asymptote',
    nameTr: 'Sonsuz Süreksizlik: f(x) = 1 / (x - 2)²',
    nameEn: 'Infinite Discontinuity: f(x) = 1 / (x - 2)²',
    formulaLatex: 'f(x) = \\frac{1}{(x - 2)^2} \\quad (x \\ne 2)',
    defaultC: 2.0,
    domain: [0.0, 4.0],
    xRange: [0.0, 4.0],
    yRange: [0.0, 10.0],
    defaultFc: null,
    fn: (x: number) => {
      const denom = (x - 2.0) * (x - 2.0);
      if (denom < 1e-10) return null;
      return 1.0 / denom;
    },
    analyticLeftLimit: null, // approaches +infinity
    analyticRightLimit: null, // approaches +infinity
    hasRemovableHole: false
  },
  'ivt-polynomial': {
    id: 'ivt-polynomial',
    nameTr: 'Ara Değer Teoremi (IVT): f(x) = x³ - x - 1',
    nameEn: 'Intermediate Value Theorem: f(x) = x³ - x - 1',
    formulaLatex: 'f(x) = x^3 - x - 1 \\quad (x \\in [1, 2])',
    defaultC: 1.3247,
    domain: [0.5, 2.5],
    xRange: [0.5, 2.5],
    yRange: [-2.0, 6.0],
    defaultFc: -0.00004,
    fn: (x: number) => x * x * x - x - 1.0,
    analyticLeftLimit: 1.3247 * 1.3247 * 1.3247 - 1.3247 - 1.0,
    analyticRightLimit: 1.3247 * 1.3247 * 1.3247 - 1.3247 - 1.0,
    hasRemovableHole: false
  },
  'smooth-sigmoid': {
    id: 'smooth-sigmoid',
    nameTr: 'AI Yumuşak Yaklaşım: Lojistik Sigmoid vs Basamak',
    nameEn: 'AI Smooth Surrogate: Logistic Sigmoid vs Step',
    formulaLatex: '\\sigma(k x) = \\frac{1}{1 + e^{-k x}} \\quad (k \\text{ diklik})',
    defaultC: 0.0,
    domain: [-3.0, 3.0],
    xRange: [-3.0, 3.0],
    yRange: [-0.2, 1.2],
    defaultFc: 0.5,
    fn: (x: number) => 1.0 / (1.0 + Math.exp(-4.0 * x)),
    analyticLeftLimit: 0.5,
    analyticRightLimit: 0.5,
    hasRemovableHole: false
  }
};

export type ContinuityConditionCheck = Readonly<{
  modelId: ContinuityModelId;
  c: number;
  fcValue: number | null;
  condition1Defined: boolean;
  leftLimit: number | null;
  rightLimit: number | null;
  limitValue: number | null;
  condition2LimitExists: boolean;
  condition3LimitEqualsFc: boolean;
  isContinuous: boolean;
  discontinuityType: DiscontinuityType;
}>;

/**
 * Evaluates the 3 classical continuity conditions at a point c:
 * 1. f(c) is defined
 * 2. lim_{x -> c} f(x) exists (and is finite)
 * 3. lim_{x -> c} f(x) = f(c)
 */
export function evaluateContinuityAtPoint(
  modelId: ContinuityModelId,
  c: number,
  customFc: number | null = null,
  tolerance = 1e-4
): ContinuityConditionCheck {
  const model = CONTINUITY_CATALOG[modelId];

  // 1. Check if f(c) is defined
  const fc = modelId === 'removable-hole' ? customFc : model.fn(c, customFc);
  const condition1Defined = fc !== null && Number.isFinite(fc);

  // 2. Evaluate limits
  const leftLimit = model.analyticLeftLimit;
  const rightLimit = model.analyticRightLimit;

  let condition2LimitExists = false;
  let limitValue: number | null = null;

  if (leftLimit !== null && rightLimit !== null) {
    if (Math.abs(leftLimit - rightLimit) <= tolerance) {
      condition2LimitExists = true;
      limitValue = (leftLimit + rightLimit) / 2.0;
    }
  }

  // 3. Check equality
  let condition3LimitEqualsFc = false;
  if (condition1Defined && condition2LimitExists && limitValue !== null && fc !== null) {
    if (Math.abs(limitValue - fc) <= tolerance) {
      condition3LimitEqualsFc = true;
    }
  }

  const isContinuous = condition1Defined && condition2LimitExists && condition3LimitEqualsFc;

  // Determine discontinuity taxonomy
  let discontinuityType: DiscontinuityType = 'none';
  if (!isContinuous) {
    if (modelId === 'infinite-asymptote' || leftLimit === null || rightLimit === null) {
      discontinuityType = 'infinite';
    } else if (Math.abs(leftLimit - rightLimit) > tolerance) {
      discontinuityType = 'jump';
    } else if (condition2LimitExists) {
      discontinuityType = 'removable';
    } else {
      discontinuityType = 'essential';
    }
  }

  return {
    modelId,
    c,
    fcValue: fc,
    condition1Defined,
    leftLimit,
    rightLimit,
    limitValue,
    condition2LimitExists,
    condition3LimitEqualsFc,
    isContinuous,
    discontinuityType
  };
}

export type BisectionStep = Readonly<{
  step: number;
  left: number;
  right: number;
  mid: number;
  fMid: number;
}>;

export type IvtEvaluation = Readonly<{
  a: number;
  b: number;
  fa: number;
  fb: number;
  targetY: number;
  isApplicable: boolean;
  cFound: number | null;
  fcFound: number | null;
  steps: readonly BisectionStep[];
}>;

/**
 * Thomas 13e Theorem 11: Intermediate Value Theorem (IVT)
 * Validates that f is continuous on [a, b], targetY lies between f(a) and f(b),
 * and computes intermediate root c such that f(c) = targetY via Bisection.
 */
export function evaluateIntermediateValueTheorem(
  modelId: ContinuityModelId,
  a: number,
  b: number,
  targetY = 0.0,
  maxIterations = 22
): IvtEvaluation {
  const model = CONTINUITY_CATALOG[modelId];
  const fa = model.fn(a);
  const fb = model.fn(b);

  if (fa === null || fb === null || !Number.isFinite(fa) || !Number.isFinite(fb)) {
    return {
      a,
      b,
      fa: 0,
      fb: 0,
      targetY,
      isApplicable: false,
      cFound: null,
      fcFound: null,
      steps: []
    };
  }

  const minY = Math.min(fa, fb);
  const maxY = Math.max(fa, fb);

  // targetY must lie between fa and fb (inclusive or within floating margin)
  const isApplicable = targetY >= minY - 1e-6 && targetY <= maxY + 1e-6;

  if (!isApplicable) {
    return {
      a,
      b,
      fa,
      fb,
      targetY,
      isApplicable: false,
      cFound: null,
      fcFound: null,
      steps: []
    };
  }

  // Bisection algorithm to solve g(x) = f(x) - targetY = 0
  let left = Math.min(a, b);
  let right = Math.max(a, b);
  const steps: BisectionStep[] = [];

  let gLeft = (model.fn(left) ?? 0) - targetY;

  let mid = (left + right) / 2.0;
  let fMid = model.fn(mid) ?? 0;

  for (let i = 1; i <= maxIterations; i += 1) {
    mid = (left + right) / 2.0;
    fMid = model.fn(mid) ?? 0;
    const gMid = fMid - targetY;

    steps.push({
      step: i,
      left,
      right,
      mid,
      fMid
    });

    if (Math.abs(gMid) < 1e-6 || Math.abs(right - left) < 1e-6) {
      break;
    }

    if (gLeft * gMid <= 0) {
      right = mid;
    } else {
      left = mid;
      gLeft = gMid;
    }
  }

  return {
    a,
    b,
    fa,
    fb,
    targetY,
    isApplicable: true,
    cFound: mid,
    fcFound: fMid,
    steps
  };
}

/**
 * AI & Deep Learning Bridge:
 * Compares discontinuous Heaviside step U(x) with continuous logistic sigmoid sigma(k * x).
 * Shows why gradient descent requires continuity:
 * sigma'(k*x) = k * sigma(k*x) * (1 - sigma(k*x))
 */
export type SmoothSurrogateEvaluation = Readonly<{
  x: number;
  sharpnessK: number;
  stepValue: number;
  sigmoidValue: number;
  sigmoidDerivative: number;
  difference: number;
}>;

export function evaluateSmoothSurrogate(
  x: number,
  sharpnessK = 4.0
): SmoothSurrogateEvaluation {
  const stepValue = x < 0.0 ? 0.0 : 1.0;
  const z = sharpnessK * x;

  // Stable sigmoid
  const sigmoidValue = z >= 0.0
    ? 1.0 / (1.0 + Math.exp(-z))
    : Math.exp(z) / (1.0 + Math.exp(z));

  const sigmoidDerivative = sharpnessK * sigmoidValue * (1.0 - sigmoidValue);
  const difference = Math.abs(stepValue - sigmoidValue);

  return {
    x,
    sharpnessK,
    stepValue,
    sigmoidValue,
    sigmoidDerivative,
    difference
  };
}

/**
 * Sample continuous/piecewise curve points for SVG graphing
 */
export function sampleContinuityCurve(
  modelId: ContinuityModelId,
  xMin: number,
  xMax: number,
  customFc: number | null = null,
  samplesCount = 180
): readonly (Point2D | null)[] {
  const model = CONTINUITY_CATALOG[modelId];
  const points: (Point2D | null)[] = [];
  const step = (xMax - xMin) / (samplesCount - 1);

  for (let i = 0; i < samplesCount; i += 1) {
    const x = xMin + i * step;

    // Detect singularity
    const y = model.fn(x, customFc);
    if (y === null || !Number.isFinite(y)) {
      points.push(null);
    } else {
      points.push({x, y});
    }
  }

  return points;
}
