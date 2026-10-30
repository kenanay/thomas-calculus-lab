/**
 * Thomas' Calculus 13e Chapter 2.4
 * One-Sided Limits (Tek Taraflı Limitler)
 *
 * Core mathematical engine for:
 * - Left-hand limits: lim_{x -> c-} f(x) = L1
 * - Right-hand limits: lim_{x -> c+} f(x) = L2
 * - Theorem 6: Two-sided limit existence iff L1 == L2 (lim_{x -> c} f(x) = L <=> lim_{x -> c-} f(x) = lim_{x -> c+} f(x) = L)
 * - Piecewise discontinuous models & jump discontinuities (Heaviside, Greatest Integer / Floor)
 * - Domain boundary limits (Semicircle sqrt(4 - x^2) on [-2, 2] at x = -2 and x = 2)
 * - Trigonometric foundational limit lim_{theta -> 0} (sin theta)/theta = 1 (Theorem 7)
 * - Modern AI / Deep Learning bridge: ReLU non-differentiability at x = 0, one-sided directional derivatives, and subgradients [0, 1]
 */

import type {Point2D} from './index';

export type OneSidedModelId =
  | 'step-heaviside'
  | 'piecewise-continuous'
  | 'semicircle-boundary'
  | 'floor-greatest-integer'
  | 'sinc-geometric';

export type DirectionalApproachPoint = Readonly<{
  step: number;
  xLeft: number;
  yLeft: number | null;
  xRight: number;
  yRight: number | null;
}>;

export type PiecewisePointType = 'open' | 'closed';

export type PiecewiseMarker = Readonly<{
  x: number;
  y: number;
  type: PiecewisePointType;
  label?: string;
}>;

export type OneSidedModelInfo = Readonly<{
  id: OneSidedModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  targetC: number;
  leftAnalyticLimit: number | null;
  rightAnalyticLimit: number | null;
  twoSidedAnalyticLimit: number | null;
  twoSidedExists: boolean;
  discontinuityType: 'none' | 'jump' | 'boundary' | 'removable';
  domain: readonly [number, number];
  xRange: readonly [number, number];
  yRange: readonly [number, number];
  fn: (x: number) => number | null;
  markers: readonly PiecewiseMarker[];
}>;

export const ONE_SIDED_CATALOG: Readonly<Record<OneSidedModelId, OneSidedModelInfo>> = {
  'step-heaviside': {
    id: 'step-heaviside',
    nameTr: 'Birim Basamak Fonksiyonu: U(x) (Heaviside)',
    nameEn: 'Unit Step Function: U(x) (Heaviside)',
    formulaLatex: 'U(x) = \\begin{cases} 0, & x < 0 \\\\ 1, & x \\ge 0 \\end{cases}',
    targetC: 0.0,
    leftAnalyticLimit: 0.0,
    rightAnalyticLimit: 1.0,
    twoSidedAnalyticLimit: null,
    twoSidedExists: false,
    discontinuityType: 'jump',
    domain: [-3.0, 3.0],
    xRange: [-3.0, 3.0],
    yRange: [-0.5, 1.5],
    fn: (x: number) => (x < 0.0 ? 0.0 : 1.0),
    markers: [
      {x: 0.0, y: 0.0, type: 'open', label: '(0, 0) açık'},
      {x: 0.0, y: 1.0, type: 'closed', label: '(0, 1) kapalı'}
    ]
  },
  'piecewise-continuous': {
    id: 'piecewise-continuous',
    nameTr: 'Birleşen Parçalı Fonksiyon: f(x) (x=2)',
    nameEn: 'Matching Piecewise Function: f(x) (at x=2)',
    formulaLatex: 'f(x) = \\begin{cases} x + 1, & x < 2 \\\\ 5 - x, & x \\ge 2 \\end{cases}',
    targetC: 2.0,
    leftAnalyticLimit: 3.0,
    rightAnalyticLimit: 3.0,
    twoSidedAnalyticLimit: 3.0,
    twoSidedExists: true,
    discontinuityType: 'none',
    domain: [-1.0, 5.0],
    xRange: [-1.0, 5.0],
    yRange: [0.0, 4.5],
    fn: (x: number) => (x < 2.0 ? x + 1.0 : 5.0 - x),
    markers: [
      {x: 2.0, y: 3.0, type: 'closed', label: '(2, 3) tepe'}
    ]
  },
  'semicircle-boundary': {
    id: 'semicircle-boundary',
    nameTr: 'Tanım Kümesi Sınırı: f(x) = √(4 - x²)',
    nameEn: 'Domain Boundary: f(x) = √(4 - x²)',
    formulaLatex: 'f(x) = \\sqrt{4 - x^2} \\quad (x \\in [-2, 2])',
    targetC: -2.0,
    leftAnalyticLimit: null,
    rightAnalyticLimit: 0.0,
    twoSidedAnalyticLimit: null,
    twoSidedExists: false,
    discontinuityType: 'boundary',
    domain: [-2.0, 2.0],
    xRange: [-2.5, 2.5],
    yRange: [-0.5, 2.5],
    fn: (x: number) => {
      const val = 4.0 - x * x;
      if (val < -1e-9) return null;
      return Math.sqrt(Math.max(0.0, val));
    },
    markers: [
      {x: -2.0, y: 0.0, type: 'closed', label: '(-2, 0) sol sınır'},
      {x: 2.0, y: 0.0, type: 'closed', label: '(2, 0) sağ sınır'}
    ]
  },
  'floor-greatest-integer': {
    id: 'floor-greatest-integer',
    nameTr: 'Tam Değer Fonksiyonu: f(x) = ⌊x⌋ (x=3)',
    nameEn: 'Greatest Integer Function: f(x) = ⌊x⌋ (at x=3)',
    formulaLatex: 'f(x) = \\lfloor x \\rfloor \\quad (c = 3)',
    targetC: 3.0,
    leftAnalyticLimit: 2.0,
    rightAnalyticLimit: 3.0,
    twoSidedAnalyticLimit: null,
    twoSidedExists: false,
    discontinuityType: 'jump',
    domain: [0.5, 4.5],
    xRange: [0.5, 4.5],
    yRange: [0.0, 4.5],
    fn: (x: number) => Math.floor(x + 1e-11),
    markers: [
      {x: 3.0, y: 2.0, type: 'open', label: '(3, 2) açık'},
      {x: 3.0, y: 3.0, type: 'closed', label: '(3, 3) kapalı'}
    ]
  },
  'sinc-geometric': {
    id: 'sinc-geometric',
    nameTr: 'Trigonometrik Temel Limit: f(x) = (sin x) / x',
    nameEn: 'Trigonometric Foundational Limit: f(x) = (sin x) / x',
    formulaLatex: 'f(x) = \\frac{\\sin x}{x} \\quad (x \\ne 0)',
    targetC: 0.0,
    leftAnalyticLimit: 1.0,
    rightAnalyticLimit: 1.0,
    twoSidedAnalyticLimit: 1.0,
    twoSidedExists: true,
    discontinuityType: 'removable',
    domain: [-4.0, 4.0],
    xRange: [-4.0, 4.0],
    yRange: [-0.5, 1.5],
    fn: (x: number) => {
      if (Math.abs(x) < 1e-12) return null;
      return Math.sin(x) / x;
    },
    markers: [
      {x: 0.0, y: 1.0, type: 'open', label: '(0, 1) kaldırılabilir delik'}
    ]
  }
};

export type OneSidedLimitEvaluation = Readonly<{
  modelId: OneSidedModelId;
  targetC: number;
  leftLimit: number | null;
  rightLimit: number | null;
  twoSidedLimit: number | null;
  twoSidedExists: boolean;
  discontinuityType: 'none' | 'jump' | 'boundary' | 'removable';
  jumpSize: number | null;
  approaches: readonly DirectionalApproachPoint[];
}>;

export const DEFAULT_DIRECTIONAL_STEPS: readonly number[] = [
  0.1,
  0.05,
  0.01,
  0.005,
  0.001
];

/**
 * Check whether the two-sided limit exists based on Theorem 6:
 * lim_{x -> c} f(x) = L <=> lim_{x -> c-} f(x) = lim_{x -> c+} f(x) = L
 */
export function checkTwoSidedLimitExistence(
  leftLimit: number | null,
  rightLimit: number | null,
  tolerance = 1e-5
): {exists: boolean; value: number | null; jump: number | null} {
  if (leftLimit === null || rightLimit === null) {
    return {exists: false, value: null, jump: null};
  }

  const diff = Math.abs(leftLimit - rightLimit);
  if (diff <= tolerance) {
    return {
      exists: true,
      value: (leftLimit + rightLimit) / 2.0,
      jump: 0.0
    };
  }

  return {
    exists: false,
    value: null,
    jump: diff
  };
}

/**
 * Sample numerical directional approach values for shrinking h > 0
 */
export function sampleDirectionalApproaches(
  modelId: OneSidedModelId,
  c: number,
  steps: readonly number[] = DEFAULT_DIRECTIONAL_STEPS
): readonly DirectionalApproachPoint[] {
  const model = ONE_SIDED_CATALOG[modelId];

  return steps.map((step) => {
    const xLeft = c - step;
    const xRight = c + step;

    const yLeft = model.fn(xLeft);
    const yRight = model.fn(xRight);

    return {
      step,
      xLeft,
      yLeft,
      xRight,
      yRight
    };
  });
}

/**
 * Full evaluation of one-sided limits for a given model
 */
export function evaluateOneSidedLimits(
  modelId: OneSidedModelId,
  customC?: number,
  steps: readonly number[] = DEFAULT_DIRECTIONAL_STEPS
): OneSidedLimitEvaluation {
  const model = ONE_SIDED_CATALOG[modelId];
  const targetC = customC ?? model.targetC;

  const leftLimit = model.leftAnalyticLimit;
  const rightLimit = model.rightAnalyticLimit;

  const existence = checkTwoSidedLimitExistence(leftLimit, rightLimit);
  const approaches = sampleDirectionalApproaches(modelId, targetC, steps);

  return {
    modelId,
    targetC,
    leftLimit,
    rightLimit,
    twoSidedLimit: existence.value,
    twoSidedExists: existence.exists,
    discontinuityType: model.discontinuityType,
    jumpSize: existence.jump,
    approaches
  };
}

/**
 * AI & Deep Learning Bridge:
 * Evaluates the ReLU (Rectified Linear Unit) activation function:
 * f(x) = max(0, x)
 * and its directional derivatives at x:
 * lim_{h -> 0-} (f(x+h) - f(x)) / h
 * lim_{h -> 0+} (f(x+h) - f(x)) / h
 * At x = 0, left derivative is 0, right derivative is 1.
 * Subgradient range is [0, 1].
 */
export type ReluSubgradientEvaluation = Readonly<{
  x: number;
  value: number;
  leftDerivative: number;
  rightDerivative: number;
  isDifferentiable: boolean;
  subgradientRange: readonly [number, number];
  pytorchChoice: number;
  tensorflowChoice: number;
}>;

export function evaluateSubgradientRelu(x: number): ReluSubgradientEvaluation {
  const value = Math.max(0.0, x);

  let leftDerivative: number;
  let rightDerivative: number;
  let isDifferentiable: boolean;
  let subgradientRange: readonly [number, number];

  if (x < -1e-8) {
    leftDerivative = 0.0;
    rightDerivative = 0.0;
    isDifferentiable = true;
    subgradientRange = [0.0, 0.0];
  } else if (x > 1e-8) {
    leftDerivative = 1.0;
    rightDerivative = 1.0;
    isDifferentiable = true;
    subgradientRange = [1.0, 1.0];
  } else {
    // Exactly at x = 0 (or within numerical zero band)
    leftDerivative = 0.0;
    rightDerivative = 1.0;
    isDifferentiable = false;
    subgradientRange = [0.0, 1.0];
  }

  return {
    x,
    value,
    leftDerivative,
    rightDerivative,
    isDifferentiable,
    subgradientRange,
    pytorchChoice: 0.0, // In PyTorch autograd, d/dx ReLU(0) = 0
    tensorflowChoice: 0.0 // In TensorFlow tf.nn.relu, d/dx at 0 = 0
  };
}

/**
 * Sample continuous/piecewise curve points for SVG graphing
 */
export function sampleOneSidedCurve(
  modelId: OneSidedModelId,
  xMin: number,
  xMax: number,
  samplesCount = 180
): readonly (Point2D | null)[] {
  const model = ONE_SIDED_CATALOG[modelId];
  const points: (Point2D | null)[] = [];
  const step = (xMax - xMin) / (samplesCount - 1);

  for (let i = 0; i < samplesCount; i += 1) {
    const x = xMin + i * step;

    // Detect singularity or domain boundary
    const y = model.fn(x);
    if (y === null || !Number.isFinite(y)) {
      points.push(null);
    } else {
      points.push({x, y});
    }
  }

  return points;
}
