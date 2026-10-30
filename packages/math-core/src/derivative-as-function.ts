/**
 * Thomas' Calculus 13e Section 3.2: The Derivative as a Function.
 *
 * Core mathematical engine for evaluating f(x) and its derived function f'(x),
 * tracking domain relations (dom(f') ⊆ dom(f)), singular points (corners, vertical tangents),
 * and forward-mode automatic differentiation via dual numbers (a + bε, ε² = 0).
 */

import type {Point2D} from './index';
import type {LineEquation} from './rates-and-tangents';

export type FunctionModelId =
  | 'quadratic'
  | 'cubic'
  | 'absolute-value'
  | 'cube-root';

export type DifferentiabilityStatus =
  | 'differentiable'
  | 'corner'
  | 'vertical-tangent'
  | 'out-of-domain';

export type DualNumber = Readonly<{
  real: number;
  dual: number;
}>;

export type FunctionPointState = Readonly<{
  x: number;
  fx: number | null;
  fPrime: number | null;
  status: DifferentiabilityStatus;
  tangentLine: LineEquation | null;
  dualNumber: DualNumber | null;
  explanationTr: string;
  explanationEn: string;
}>;

export type FunctionModelConfig = Readonly<{
  id: FunctionModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  derivativeLatex: string;
  defaultX: number;
  xRange: readonly [number, number];
  fRange: readonly [number, number];
  fPrimeRange: readonly [number, number];
  domFTextTr: string;
  domFTextEn: string;
  domFPrimeTextTr: string;
  domFPrimeTextEn: string;
  fn: (x: number) => number | null;
  fPrime: (x: number) => number | null;
  evaluateDual: (x: number) => DualNumber | null;
}>;

const ZERO_TOLERANCE = 1e-11;

export const FUNCTION_MODELS: Readonly<Record<FunctionModelId, FunctionModelConfig>> = {
  quadratic: {
    id: 'quadratic',
    nameTr: 'Parabol: f(x) = x² - 2x',
    nameEn: 'Parabola: f(x) = x² - 2x',
    formulaLatex: 'f(x) = x^2 - 2x',
    derivativeLatex: "f'(x) = 2x - 2",
    defaultX: 2,
    xRange: [-2, 4],
    fRange: [-2, 8],
    fPrimeRange: [-6, 6],
    domFTextTr: '(-∞, +∞)',
    domFTextEn: '(-∞, +∞)',
    domFPrimeTextTr: '(-∞, +∞)',
    domFPrimeTextEn: '(-∞, +∞)',
    fn: (x) => x * x - 2 * x,
    fPrime: (x) => 2 * x - 2,
    evaluateDual: (x) => ({
      real: x * x - 2 * x,
      dual: 2 * x - 2
    })
  },
  cubic: {
    id: 'cubic',
    nameTr: 'Kübik Salınım: f(x) = ⅓x³ - x',
    nameEn: 'Cubic Oscillation: f(x) = ⅓x³ - x',
    formulaLatex: 'f(x) = \\frac{1}{3}x^3 - x',
    derivativeLatex: "f'(x) = x^2 - 1",
    defaultX: 0,
    xRange: [-3, 3],
    fRange: [-3, 3],
    fPrimeRange: [-2, 8],
    domFTextTr: '(-∞, +∞)',
    domFTextEn: '(-∞, +∞)',
    domFPrimeTextTr: '(-∞, +∞)',
    domFPrimeTextEn: '(-∞, +∞)',
    fn: (x) => (x * x * x) / 3 - x,
    fPrime: (x) => x * x - 1,
    evaluateDual: (x) => ({
      real: (x * x * x) / 3 - x,
      dual: x * x - 1
    })
  },
  'absolute-value': {
    id: 'absolute-value',
    nameTr: 'Köşe (Mutlak Değer): f(x) = |x|',
    nameEn: 'Corner (Absolute Value): f(x) = |x|',
    formulaLatex: 'f(x) = |x|',
    derivativeLatex: "f'(x) = \\operatorname{sgn}(x) \\quad (x \\neq 0)",
    defaultX: 1,
    xRange: [-3, 3],
    fRange: [-0.5, 3.5],
    fPrimeRange: [-2, 2],
    domFTextTr: '(-∞, +∞)',
    domFTextEn: '(-∞, +∞)',
    domFPrimeTextTr: '(-∞, 0) ∪ (0, +∞)',
    domFPrimeTextEn: '(-∞, 0) ∪ (0, +∞)',
    fn: (x) => Math.abs(x),
    fPrime: (x) => {
      if (Math.abs(x) <= ZERO_TOLERANCE) return null;
      return x > 0 ? 1 : -1;
    },
    evaluateDual: (x) => {
      if (Math.abs(x) <= ZERO_TOLERANCE) return null;
      return {
        real: Math.abs(x),
        dual: x > 0 ? 1 : -1
      };
    }
  },
  'cube-root': {
    id: 'cube-root',
    nameTr: 'Dik Teğet (Küpkök): f(x) = ∛x',
    nameEn: 'Vertical Tangent (Cube Root): f(x) = ∛x',
    formulaLatex: 'f(x) = \\sqrt[3]{x}',
    derivativeLatex: "f'(x) = \\frac{1}{3x^{2/3}} \\quad (x \\neq 0)",
    defaultX: 1,
    xRange: [-3, 3],
    fRange: [-2, 2],
    fPrimeRange: [-1, 5],
    domFTextTr: '(-∞, +∞)',
    domFTextEn: '(-∞, +∞)',
    domFPrimeTextTr: '(-∞, 0) ∪ (0, +∞)',
    domFPrimeTextEn: '(-∞, 0) ∪ (0, +∞)',
    fn: (x) => Math.cbrt(x),
    fPrime: (x) => {
      if (Math.abs(x) <= ZERO_TOLERANCE) return null;
      return 1 / (3 * Math.cbrt(x * x));
    },
    evaluateDual: (x) => {
      if (Math.abs(x) <= ZERO_TOLERANCE) return null;
      return {
        real: Math.cbrt(x),
        dual: 1 / (3 * Math.cbrt(x * x))
      };
    }
  }
};

/**
 * Evaluates the function f(x), its derivative f'(x), and tangency state at a chosen x.
 */
export function evaluateFunctionAndDerivative(
  modelId: FunctionModelId,
  x: number
): FunctionPointState {
  const model = FUNCTION_MODELS[modelId];
  if (!Number.isFinite(x)) {
    return {
      x,
      fx: null,
      fPrime: null,
      status: 'out-of-domain',
      tangentLine: null,
      dualNumber: null,
      explanationTr: 'Tanımsız x değeri.',
      explanationEn: 'Undefined x value.'
    };
  }

  const fx = model.fn(x);
  if (fx === null || !Number.isFinite(fx)) {
    return {
      x,
      fx: null,
      fPrime: null,
      status: 'out-of-domain',
      tangentLine: null,
      dualNumber: null,
      explanationTr: `x = ${x.toFixed(2)} noktasında fonksiyon f(x) tanımsızdır.`,
      explanationEn: `Function f(x) is undefined at x = ${x.toFixed(2)}.`
    };
  }

  // Singularities
  if (modelId === 'absolute-value' && Math.abs(x) <= ZERO_TOLERANCE) {
    return {
      x: 0,
      fx: 0,
      fPrime: null,
      status: 'corner',
      tangentLine: null,
      dualNumber: null,
      explanationTr:
        'x = 0 noktasında bir köşe (corner) vardır. Sol türev (-1) ile sağ türev (+1) eşit olmadığından f\'(0) tanımsızdır.',
      explanationEn:
        'There is a corner at x = 0. Since the left derivative (-1) and right derivative (+1) differ, f\'(0) does not exist.'
    };
  }

  if (modelId === 'cube-root' && Math.abs(x) <= ZERO_TOLERANCE) {
    return {
      x: 0,
      fx: 0,
      fPrime: null,
      status: 'vertical-tangent',
      tangentLine: null,
      dualNumber: null,
      explanationTr:
        'x = 0 noktasında dik teğet (x = 0) vardır. Fark bölümünün limiti +∞\'a gittiğinden sonlu bir f\'(0) değeri yoktur.',
      explanationEn:
        'There is a vertical tangent (x = 0) at x = 0. As the difference quotient approaches +∞, finite f\'(0) does not exist.'
    };
  }

  const fPrime = model.fPrime(x);
  const dual = model.evaluateDual(x);

  if (fPrime === null || !Number.isFinite(fPrime)) {
    return {
      x,
      fx,
      fPrime: null,
      status: 'out-of-domain',
      tangentLine: null,
      dualNumber: null,
      explanationTr: `x = ${x.toFixed(2)} noktasında türev f'(x) tanımsızdır.`,
      explanationEn: `Derivative f'(x) is undefined at x = ${x.toFixed(2)}.`
    };
  }

  const tangentIntercept = fx - fPrime * x;

  return {
    x,
    fx,
    fPrime,
    status: 'differentiable',
    tangentLine: {
      m: fPrime,
      b: tangentIntercept
    },
    dualNumber: dual,
    explanationTr: `x = ${x.toFixed(2)} noktasında f(x) türevlenebilirdir: teğet eğimi m = ${fPrime.toFixed(3)}.`,
    explanationEn: `f(x) is differentiable at x = ${x.toFixed(2)}: tangent slope m = ${fPrime.toFixed(3)}.`
  };
}

/**
 * Samples points along the curve y = f(x) for SVG rendering.
 */
export function sampleFunctionCurve(
  modelId: FunctionModelId,
  samples = 120
): readonly Point2D[] {
  const model = FUNCTION_MODELS[modelId];
  const [minX, maxX] = model.xRange;
  const step = (maxX - minX) / (samples - 1);
  const points: Point2D[] = [];

  for (let i = 0; i < samples; i++) {
    const x = minX + i * step;
    const y = model.fn(x);
    if (y !== null && Number.isFinite(y)) {
      points.push({x, y});
    }
  }

  return points;
}

export type DerivativeCurveSegment = readonly Point2D[];

/**
 * Samples points along the derivative curve y = f'(x) as piecewise continuous segments,
 * avoiding connecting across singularities (e.g. corner at x=0 for |x|, or vertical asymptote at x=0 for cube-root).
 */
export function sampleDerivativeCurveSegments(
  modelId: FunctionModelId,
  samples = 140
): readonly DerivativeCurveSegment[] {
  const model = FUNCTION_MODELS[modelId];
  const [minX, maxX] = model.xRange;
  const step = (maxX - minX) / (samples - 1);

  const segments: Point2D[][] = [];
  let currentSegment: Point2D[] = [];

  for (let i = 0; i < samples; i++) {
    const x = minX + i * step;

    // Is singularity at x=0?
    if (
      (modelId === 'absolute-value' || modelId === 'cube-root') &&
      Math.abs(x) < step * 0.6
    ) {
      if (currentSegment.length > 0) {
        segments.push(currentSegment);
        currentSegment = [];
      }
      continue;
    }

    const y = model.fPrime(x);
    if (
      y !== null &&
      Number.isFinite(y) &&
      y >= model.fPrimeRange[0] - 5 &&
      y <= model.fPrimeRange[1] + 5
    ) {
      currentSegment.push({x, y});
    } else {
      if (currentSegment.length > 0) {
        segments.push(currentSegment);
        currentSegment = [];
      }
    }
  }

  if (currentSegment.length > 0) {
    segments.push(currentSegment);
  }

  return segments;
}

/**
 * Forward-mode automatic differentiation via Dual Numbers for arbitrary scalar expressions:
 * (a + bε) + (c + dε) = (a + c) + (b + d)ε
 * (a + bε) * (c + dε) = (ac) + (ad + bc)ε  [since ε² = 0]
 */
export const DualNumberOps = {
  create: (real: number, dual: number): DualNumber => ({real, dual}),
  variable: (x: number): DualNumber => ({real: x, dual: 1}),
  constant: (c: number): DualNumber => ({real: c, dual: 0}),
  add: (u: DualNumber, v: DualNumber): DualNumber => ({
    real: u.real + v.real,
    dual: u.dual + v.dual
  }),
  sub: (u: DualNumber, v: DualNumber): DualNumber => ({
    real: u.real - v.real,
    dual: u.dual - v.dual
  }),
  mul: (u: DualNumber, v: DualNumber): DualNumber => ({
    real: u.real * v.real,
    dual: u.real * v.dual + u.dual * v.real
  }),
  scale: (u: DualNumber, factor: number): DualNumber => ({
    real: u.real * factor,
    dual: u.dual * factor
  }),
  square: (u: DualNumber): DualNumber => ({
    real: u.real * u.real,
    dual: 2 * u.real * u.dual
  }),
  cube: (u: DualNumber): DualNumber => ({
    real: u.real * u.real * u.real,
    dual: 3 * u.real * u.real * u.dual
  })
} as const;
