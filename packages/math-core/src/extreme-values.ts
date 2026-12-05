/**
 * Pure TypeScript Math Engine for Thomas' Calculus 13e Chapter 4.1
 * Extreme Values of Functions (Fonksiyonların Ekstremum Değerleri)
 *
 * Core Concepts:
 * 1. Absolute (Global) Extrema:
 *    f(c) is the absolute maximum on D if f(c) >= f(x) for all x in D.
 *    f(c) is the absolute minimum on D if f(c) <= f(x) for all x in D.
 * 2. Extreme Value Theorem (EVT / Teorem 1):
 *    If f is continuous on a closed, bounded interval [a, b], then f attains
 *    both an absolute maximum M and an absolute minimum m in [a, b].
 * 3. First Derivative Theorem for Local Extreme Values (Fermat / Teorem 2):
 *    If f has a local extreme value at an interior point c of its domain,
 *    and if f' is defined at c, then f'(c) = 0.
 * 4. Critical Points:
 *    An interior point c where f'(c) = 0 or f'(c) is undefined (corner/cusp).
 * 5. Thomas 3-Step Procedure on [a, b]:
 *    Step 1: Find all critical points of f in (a, b).
 *    Step 2: Evaluate f at all critical points and at endpoints a and b.
 *    Step 3: The largest value is the absolute max, the smallest is the absolute min.
 *
 * AI / Software Bridge:
 * - Loss Surface Minima & Saddles: Non-convex loss optimization in machine learning.
 * - Box-Constrained Optimization: In bounded hyperparameter tuning or weight clipping,
 *   the constrained optimum often lands on the interval boundary (endpoints a or b)
 *   where the gradient is non-zero (active constraint).
 */

import type { MathResult, Point2D } from './index';

export type ExtremeValueModelId =
  | 'cubic-polynomial'
  | 'two-thirds-power'
  | 'rational-witch'
  | 'sine-wave'
  | 'absolute-value';

export type CandidatePointType =
  | 'critical-zero'
  | 'critical-undefined'
  | 'left-endpoint'
  | 'right-endpoint';

export type ExtremumClassification =
  | 'absolute-max'
  | 'absolute-min'
  | 'local-max'
  | 'local-min'
  | 'both'
  | 'none';

export type CandidatePoint = Readonly<{
  x: number;
  y: number;
  type: CandidatePointType;
  classification: ExtremumClassification;
  isCritical: boolean;
  derivative: number | null; // null if undefined
}>;

export type ExtremeValuesEvalResult = Readonly<{
  modelId: ExtremeValueModelId;
  intervalA: number;
  intervalB: number;
  candidates: readonly CandidatePoint[];
  absoluteMax: CandidatePoint;
  absoluteMin: CandidatePoint;
  evtApplies: boolean;
  curvePoints: readonly Point2D[];
  formulaLatex: string;
  explanationTr: string;
  explanationEn: string;
}>;

export type BoxConstrainedOptimizationResult = Readonly<{
  lossDescription: string;
  unconstrainedMin: Point2D;
  boxMin: number;
  boxMax: number;
  constrainedMin: Point2D;
  isAtBoundary: boolean;
  activeConstraint: 'none' | 'lower-bound' | 'upper-bound';
  explanationTr: string;
  explanationEn: string;
}>;

export type ExtremeValueModelMeta = Readonly<{
  id: ExtremeValueModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  defaultA: number;
  defaultB: number;
  allowedMinA: number;
  allowedMaxB: number;
  step: number;
}>;

export const EXTREME_VALUE_MODELS: readonly ExtremeValueModelMeta[] = [
  {
    id: 'cubic-polynomial',
    nameTr: 'Kübik Polinom: f(x) = x³ - 3x² + 1',
    nameEn: 'Cubic Polynomial: f(x) = x³ - 3x² + 1',
    formulaLatex: 'f(x) = x^3 - 3x^2 + 1',
    defaultA: -0.5,
    defaultB: 4.0,
    allowedMinA: -2.0,
    allowedMaxB: 4.5,
    step: 0.1
  },
  {
    id: 'two-thirds-power',
    nameTr: 'Köşeli Üs: f(x) = x^(2/3) (Sivri Uç)',
    nameEn: 'Two-Thirds Power: f(x) = x^(2/3) (Cusp)',
    formulaLatex: 'f(x) = x^{2/3}',
    defaultA: -1.0,
    defaultB: 8.0,
    allowedMinA: -3.0,
    allowedMaxB: 9.0,
    step: 0.1
  },
  {
    id: 'rational-witch',
    nameTr: 'Rasyonel: f(x) = x / (x² + 1)',
    nameEn: 'Rational: f(x) = x / (x² + 1)',
    formulaLatex: 'f(x) = \\frac{x}{x^2 + 1}',
    defaultA: -2.0,
    defaultB: 2.0,
    allowedMinA: -4.0,
    allowedMaxB: 4.0,
    step: 0.1
  },
  {
    id: 'sine-wave',
    nameTr: 'Sinüzoidal: f(x) = sin(x)',
    nameEn: 'Sinusoidal: f(x) = sin(x)',
    formulaLatex: 'f(x) = \\sin(x)',
    defaultA: 0.0,
    defaultB: 6.28,
    allowedMinA: -3.14,
    allowedMaxB: 7.0,
    step: 0.1
  },
  {
    id: 'absolute-value',
    nameTr: 'Mutlak Değer: f(x) = |x - 1| - 2',
    nameEn: 'Absolute Value: f(x) = |x - 1| - 2',
    formulaLatex: 'f(x) = |x - 1| - 2',
    defaultA: -1.0,
    defaultB: 4.0,
    allowedMinA: -3.0,
    allowedMaxB: 5.0,
    step: 0.1
  }
];

export function getExtremeValueModelMeta(modelId: ExtremeValueModelId): ExtremeValueModelMeta {
  const found = EXTREME_VALUE_MODELS.find((m) => m.id === modelId);
  if (!found) throw new Error(`Unknown model: ${modelId}`);
  return found;
}

/**
 * Evaluates function value and derivative for a model.
 * Derivative is null if undefined at that point.
 */
export function evaluateModelFunctionAndDerivative(
  modelId: ExtremeValueModelId,
  x: number
): { y: number; derivative: number | null } {
  switch (modelId) {
    case 'cubic-polynomial': {
      // f(x) = x^3 - 3x^2 + 1
      // f'(x) = 3x^2 - 6x
      const y = x * x * x - 3 * x * x + 1;
      const derivative = 3 * x * x - 6 * x;
      return { y, derivative };
    }
    case 'two-thirds-power': {
      // f(x) = x^(2/3) = (x^2)^(1/3)
      // f'(x) = 2 / (3 * x^(1/3))
      const y = Math.cbrt(x * x);
      if (Math.abs(x) < 1e-9) {
        return { y: 0, derivative: null }; // Undefined at x = 0 (cusp)
      }
      const derivative = (2 / 3) / Math.cbrt(x);
      return { y, derivative };
    }
    case 'rational-witch': {
      // f(x) = x / (x^2 + 1)
      // f'(x) = (1 - x^2) / (x^2 + 1)^2
      const denom = x * x + 1;
      const y = x / denom;
      const derivative = (1 - x * x) / (denom * denom);
      return { y, derivative };
    }
    case 'sine-wave': {
      // f(x) = sin(x)
      // f'(x) = cos(x)
      return { y: Math.sin(x), derivative: Math.cos(x) };
    }
    case 'absolute-value': {
      // f(x) = |x - 1| - 2
      const diff = x - 1;
      const y = Math.abs(diff) - 2;
      if (Math.abs(diff) < 1e-9) {
        return { y: -2, derivative: null }; // Corner at x = 1
      }
      const derivative = diff > 0 ? 1 : -1;
      return { y, derivative };
    }
  }
}

/**
 * Finds all theoretical critical points of a model that lie strictly inside (a, b).
 */
export function getModelCriticalPoints(
  modelId: ExtremeValueModelId,
  a: number,
  b: number
): readonly { x: number; isZeroDerivative: boolean }[] {
  const points: { x: number; isZeroDerivative: boolean }[] = [];

  switch (modelId) {
    case 'cubic-polynomial': {
      // f'(x) = 3x(x - 2) = 0 => x = 0 and x = 2
      if (a < 0 && 0 < b) points.push({ x: 0, isZeroDerivative: true });
      if (a < 2 && 2 < b) points.push({ x: 2, isZeroDerivative: true });
      break;
    }
    case 'two-thirds-power': {
      // f'(x) undefined at x = 0 (cusp)
      if (a < 0 && 0 < b) points.push({ x: 0, isZeroDerivative: false });
      break;
    }
    case 'rational-witch': {
      // f'(x) = 0 => 1 - x^2 = 0 => x = -1 and x = 1
      if (a < -1 && -1 < b) points.push({ x: -1, isZeroDerivative: true });
      if (a < 1 && 1 < b) points.push({ x: 1, isZeroDerivative: true });
      break;
    }
    case 'sine-wave': {
      // cos(x) = 0 => x = pi/2 + k*pi
      const kMin = Math.floor((a - Math.PI / 2) / Math.PI);
      const kMax = Math.ceil((b - Math.PI / 2) / Math.PI);
      for (let k = kMin; k <= kMax; k++) {
        const root = Math.PI / 2 + k * Math.PI;
        if (root > a + 1e-9 && root < b - 1e-9) {
          points.push({ x: root, isZeroDerivative: true });
        }
      }
      break;
    }
    case 'absolute-value': {
      // Corner at x = 1 (derivative undefined)
      if (a < 1 && 1 < b) points.push({ x: 1, isZeroDerivative: false });
      break;
    }
  }

  return points.sort((p1, p2) => p1.x - p2.x);
}

/**
 * Execute Thomas 3-Step Procedure on [a, b] for given model.
 */
export function evaluateExtremeValues(
  modelId: ExtremeValueModelId,
  intervalA: number,
  intervalB: number
): MathResult<ExtremeValuesEvalResult> {
  if (intervalA >= intervalB) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'extremeValues.invalidInterval',
          details: { intervalA, intervalB }
        }
      ]
    };
  }

  const meta = getExtremeValueModelMeta(modelId);

  // Step 1: Find critical points in (a, b)
  const criticals = getModelCriticalPoints(modelId, intervalA, intervalB);

  // Step 2: Evaluate f at critical points and endpoints
  const rawCandidates: Array<{
    x: number;
    y: number;
    type: CandidatePointType;
    isCritical: boolean;
    derivative: number | null;
  }> = [];

  // Left endpoint
  const leftEval = evaluateModelFunctionAndDerivative(modelId, intervalA);
  rawCandidates.push({
    x: intervalA,
    y: leftEval.y,
    type: 'left-endpoint',
    isCritical: false,
    derivative: leftEval.derivative
  });

  // Critical points
  for (const cp of criticals) {
    const cpEval = evaluateModelFunctionAndDerivative(modelId, cp.x);
    rawCandidates.push({
      x: cp.x,
      y: cpEval.y,
      type: cp.isZeroDerivative ? 'critical-zero' : 'critical-undefined',
      isCritical: true,
      derivative: cpEval.derivative
    });
  }

  // Right endpoint
  const rightEval = evaluateModelFunctionAndDerivative(modelId, intervalB);
  rawCandidates.push({
    x: intervalB,
    y: rightEval.y,
    type: 'right-endpoint',
    isCritical: false,
    derivative: rightEval.derivative
  });

  // Step 3: Find absolute max and min
  let maxVal = -Infinity;
  let minVal = Infinity;

  for (const c of rawCandidates) {
    if (c.y > maxVal) maxVal = c.y;
    if (c.y < minVal) minVal = c.y;
  }

  const candidates: CandidatePoint[] = rawCandidates.map((c) => {
    const isAbsMax = Math.abs(c.y - maxVal) < 1e-9;
    const isAbsMin = Math.abs(c.y - minVal) < 1e-9;

    let classification: ExtremumClassification = 'none';
    if (isAbsMax && isAbsMin) {
      classification = 'both';
    } else if (isAbsMax) {
      classification = 'absolute-max';
    } else if (isAbsMin) {
      classification = 'absolute-min';
    } else if (c.isCritical) {
      // Local classification from derivative sign changes / model structure
      if (modelId === 'cubic-polynomial') {
        classification = c.x === 0 ? 'local-max' : 'local-min';
      } else if (modelId === 'two-thirds-power') {
        classification = 'local-min';
      } else if (modelId === 'rational-witch') {
        classification = c.x === 1 ? 'local-max' : 'local-min';
      } else if (modelId === 'sine-wave') {
        classification = Math.cos(c.x - 0.1) > 0 ? 'local-max' : 'local-min';
      } else if (modelId === 'absolute-value') {
        classification = 'local-min';
      }
    }

    return {
      x: c.x,
      y: c.y,
      type: c.type,
      classification,
      isCritical: c.isCritical,
      derivative: c.derivative
    };
  });

  const absoluteMax = candidates.find((c) => c.classification === 'absolute-max' || c.classification === 'both') ?? candidates[0]!;
  const absoluteMin = candidates.find((c) => c.classification === 'absolute-min' || c.classification === 'both') ?? candidates[0]!;

  // Generate curve sampling points on [intervalA, intervalB]
  const sampleCount = 80;
  const stepSize = (intervalB - intervalA) / sampleCount;
  const curvePoints: Point2D[] = [];

  for (let i = 0; i <= sampleCount; i++) {
    const px = intervalA + i * stepSize;
    const py = evaluateModelFunctionAndDerivative(modelId, px).y;
    curvePoints.push({ x: px, y: py });
  }

  const explanationTr =
    `[${intervalA.toFixed(2)}, ${intervalB.toFixed(2)}] kapalı aralığında EVT gereği fonksiyon mutlak ekstremumlara ulaşır. ` +
    `Adaylar: ${candidates.length} nokta (kritik: ${criticals.length}, uç: 2). ` +
    `Mutlak Maksimum: x = ${absoluteMax.x.toFixed(2)} noktasında f(x) = ${absoluteMax.y.toFixed(4)} (${absoluteMax.type}). ` +
    `Mutlak Minimum: x = ${absoluteMin.x.toFixed(2)} noktasında f(x) = ${absoluteMin.y.toFixed(4)} (${absoluteMin.type}).`;

  const explanationEn =
    `By the Extreme Value Theorem (EVT), continuous f achieves absolute extrema on [${intervalA.toFixed(2)}, ${intervalB.toFixed(2)}]. ` +
    `Candidate list: ${candidates.length} points (${criticals.length} critical, 2 endpoints). ` +
    `Absolute Maximum: f(x) = ${absoluteMax.y.toFixed(4)} at x = ${absoluteMax.x.toFixed(2)} (${absoluteMax.type}). ` +
    `Absolute Minimum: f(x) = ${absoluteMin.y.toFixed(4)} at x = ${absoluteMin.x.toFixed(2)} (${absoluteMin.type}).`;

  return {
    ok: true,
    value: {
      modelId,
      intervalA,
      intervalB,
      candidates,
      absoluteMax,
      absoluteMin,
      evtApplies: true,
      curvePoints,
      formulaLatex: meta.formulaLatex,
      explanationTr,
      explanationEn
    },
    issues: []
  };
}

/**
 * Simulates Box-Constrained Optimization in Machine Learning / AutoML:
 * Loss: L(w) = (w - 2.5)^2 + 1 (unconstrained minimum at w = 2.5)
 * If constrained to [boxMin, boxMax], the optimum may be stuck at boundary!
 */
export function evaluateBoxConstrainedOptimization(
  boxMin: number,
  boxMax: number
): MathResult<BoxConstrainedOptimizationResult> {
  if (boxMin >= boxMax) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'extremeValues.invalidBox',
          details: { boxMin, boxMax }
        }
      ]
    };
  }

  const unconstrainedW = 2.5;
  const unconstrainedLoss = 1.0;

  let constrainedW = unconstrainedW;
  let activeConstraint: 'none' | 'lower-bound' | 'upper-bound' = 'none';

  if (unconstrainedW < boxMin) {
    constrainedW = boxMin;
    activeConstraint = 'lower-bound';
  } else if (unconstrainedW > boxMax) {
    constrainedW = boxMax;
    activeConstraint = 'upper-bound';
  }

  const constrainedLoss = Math.pow(constrainedW - 2.5, 2) + 1.0;
  const isAtBoundary = activeConstraint !== 'none';

  const explanationTr =
    isAtBoundary
      ? `Kısıtsız küresel minimum w* = ${unconstrainedW} değeri [${boxMin}, ${boxMax}] kutu kısıtının dışındadır. En iyi çözüm kısıtın ${activeConstraint === 'upper-bound' ? 'üst sınırında (b)' : 'alt sınırında (a)'} (w = ${constrainedW}) gerçekleşir; burada türev sıfır DEĞİLDİR (∇L ≠ 0).`
      : `Kutu kısıtı [${boxMin}, ${boxMax}], kısıtsız minimumu (w* = ${unconstrainedW}) kapsar. Minimum doğrudan iç noktada ∇L = 0 olarak gerçekleşir.`;

  const explanationEn =
    isAtBoundary
      ? `The unconstrained global minimum w* = ${unconstrainedW} lies outside [${boxMin}, ${boxMax}]. The optimal constrained parameter is pinned at the ${activeConstraint} (w = ${constrainedW}) where the gradient is NON-ZERO (∇L ≠ 0).`
      : `The box constraint [${boxMin}, ${boxMax}] encloses the unconstrained optimum w* = ${unconstrainedW}. The minimum occurs at an interior critical point where ∇L = 0.`;

  return {
    ok: true,
    value: {
      lossDescription: 'L(w) = (w - 2.5)^2 + 1',
      unconstrainedMin: { x: unconstrainedW, y: unconstrainedLoss },
      boxMin,
      boxMax,
      constrainedMin: { x: constrainedW, y: constrainedLoss },
      isAtBoundary,
      activeConstraint,
      explanationTr,
      explanationEn
    },
    issues: []
  };
}
