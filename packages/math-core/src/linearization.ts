/**
 * Pure TypeScript Math Engine for Thomas' Calculus 13e Chapter 3.11
 * Linearization and Differentials (Lineerleştirme ve Diferansiyeller)
 *
 * Core Concept:
 * If f is differentiable at x = a, then the approximating line
 *   L(x) = f(a) + f'(a)(x - a)
 * is the standard linearization of f at a.
 * The differential of the independent variable is dx = \Delta x.
 * The differential of the dependent variable is dy = f'(a) dx.
 * The actual change is \Delta y = f(a + \Delta x) - f(a).
 * The approximation error is E(x) = |f(x) - L(x)| = |\Delta y - dy| = o(|x - a|).
 *
 * AI / Software Bridge:
 * - First-Order Model Approximation: Taylor series truncated at order 1.
 * - Gradient Descent Trust Region: In deep learning optimization (SGD/Adam),
 *   each update assumes the local loss surface is linear: L(w) \approx L(w_t) + \nabla L(w_t)^T (w - w_t).
 *   The learning rate \eta dictates whether the step remains inside the valid trust region.
 * - Sensitivity & Error Propagation: Output variance \sigma_y \approx |f'(x)| \sigma_x.
 */

import type { MathResult, Point2D } from './index';

export type LinearizationModelId =
  | 'sqrt-one-plus-x'
  | 'cos-x'
  | 'reciprocal-one-minus-x'
  | 'cube-root'
  | 'sin-x'
  | 'sphere-volume';

export type LinearizationEvalResult = Readonly<{
  modelId: LinearizationModelId;
  centerA: number;
  evalX: number;
  dx: number;
  fOfA: number;
  fPrimeOfA: number;
  linearizationVal: number; // L(x)
  actualVal: number;        // f(x)
  dy: number;               // differential dy = f'(a) * dx
  deltaY: number;           // true change Delta y = f(x) - f(a)
  approxError: number;      // |f(x) - L(x)| = |Delta y - dy|
  relativeError: number;    // |Delta y - dy| / |f(x)|
  percentError: number;     // relativeError * 100
  formulaLatex: string;
  linearizationLatex: string;
  explanationTr: string;
  explanationEn: string;
  curvePoints: readonly Point2D[];
  tangentPoints: readonly Point2D[];
}>;

export type MeasurementErrorResult = Readonly<{
  baseValue: number;
  measurementDx: number;
  computedValue: number;
  differentialDy: number;
  actualDeltaY: number;
  absoluteError: number;
  relativeError: number;
  percentError: number;
  propagatedPercentError: number;
  explanationTr: string;
  explanationEn: string;
}>;

export type FirstOrderOptimizationStep = Readonly<{
  weight: number;
  learningRate: number;
  loss: number;
  gradient: number;
  nextWeightPredicted: number;
  nextWeightActual: number;
  surrogateLossPredicted: number;
  actualLossNext: number;
  firstOrderDiscrepancy: number;
  isInTrustRegion: boolean;
  explanationTr: string;
  explanationEn: string;
}>;

export type LinearizationModelMeta = Readonly<{
  id: LinearizationModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  defaultCenterA: number;
  defaultEvalX: number;
  minX: number;
  maxX: number;
  step: number;
}>;

export const LINEARIZATION_MODELS: readonly LinearizationModelMeta[] = [
  {
    id: 'sqrt-one-plus-x',
    nameTr: 'Karekök: f(x) = √(1 + x)',
    nameEn: 'Square Root: f(x) = √(1 + x)',
    formulaLatex: 'f(x) = \\sqrt{1 + x}',
    defaultCenterA: 0,
    defaultEvalX: 0.2,
    minX: -0.8,
    maxX: 1.5,
    step: 0.05
  },
  {
    id: 'cos-x',
    nameTr: 'Kosinüs: f(x) = cos(x)',
    nameEn: 'Cosine: f(x) = cos(x)',
    formulaLatex: 'f(x) = \\cos(x)',
    defaultCenterA: 0,
    defaultEvalX: 0.1,
    minX: -1.5,
    maxX: 1.5,
    step: 0.05
  },
  {
    id: 'reciprocal-one-minus-x',
    nameTr: 'Rasyonel: f(x) = 1/(1 - x)',
    nameEn: 'Reciprocal: f(x) = 1/(1 - x)',
    formulaLatex: 'f(x) = \\frac{1}{1 - x}',
    defaultCenterA: 0,
    defaultEvalX: 0.15,
    minX: -0.8,
    maxX: 0.8,
    step: 0.02
  },
  {
    id: 'cube-root',
    nameTr: 'Küp Kök: f(x) = ∛(1 + x)',
    nameEn: 'Cube Root: f(x) = \\sqrt[3]{1 + x}',
    formulaLatex: 'f(x) = \\sqrt[3]{1 + x}',
    defaultCenterA: 0,
    defaultEvalX: 0.2,
    minX: -0.8,
    maxX: 1.5,
    step: 0.05
  },
  {
    id: 'sin-x',
    nameTr: 'Sinüs: f(x) = sin(x)',
    nameEn: 'Sine: f(x) = sin(x)',
    formulaLatex: 'f(x) = \\sin(x)',
    defaultCenterA: 0,
    defaultEvalX: 0.15,
    minX: -1.5,
    maxX: 1.5,
    step: 0.05
  },
  {
    id: 'sphere-volume',
    nameTr: 'Küre Hacmi: V(r) = 4/3 π r³',
    nameEn: 'Sphere Volume: V(r) = 4/3 π r³',
    formulaLatex: 'V(r) = \\frac{4}{3}\\pi r^3',
    defaultCenterA: 10,
    defaultEvalX: 10.1,
    minX: 5,
    maxX: 15,
    step: 0.1
  }
];

export function getLinearizationModelMeta(modelId: LinearizationModelId): LinearizationModelMeta {
  const found = LINEARIZATION_MODELS.find((m) => m.id === modelId);
  if (!found) throw new Error(`Unknown model: ${modelId}`);
  return found;
}

/**
 * Pure evaluation of function f(x) and its derivative f'(x)
 */
export function evaluateLinearizationFunctionAndDerivative(
  modelId: LinearizationModelId,
  x: number
): {fVal: number; fPrimeVal: number} {
  switch (modelId) {
    case 'sqrt-one-plus-x': {
      if (x <= -1) throw new Error('Domain error: x must be > -1 for sqrt(1+x)');
      const val = Math.sqrt(1 + x);
      const prime = 0.5 / val;
      return {fVal: val, fPrimeVal: prime};
    }
    case 'cos-x': {
      return {fVal: Math.cos(x), fPrimeVal: -Math.sin(x)};
    }
    case 'reciprocal-one-minus-x': {
      if (Math.abs(1 - x) < 1e-9) throw new Error('Domain error: x cannot be 1 for 1/(1-x)');
      const denom = 1 - x;
      return {fVal: 1 / denom, fPrimeVal: 1 / (denom * denom)};
    }
    case 'cube-root': {
      if (x <= -1) throw new Error('Domain error: x must be > -1 for cube root base');
      const val = Math.cbrt(1 + x);
      const prime = 1 / (3 * Math.cbrt((1 + x) * (1 + x)));
      return {fVal: val, fPrimeVal: prime};
    }
    case 'sin-x': {
      return {fVal: Math.sin(x), fPrimeVal: Math.cos(x)};
    }
    case 'sphere-volume': {
      if (x <= 0) throw new Error('Domain error: radius r must be > 0');
      const val = (4 / 3) * Math.PI * (x * x * x);
      const prime = 4 * Math.PI * (x * x);
      return {fVal: val, fPrimeVal: prime};
    }
  }
}

/**
 * Evaluate linearization L(x) and differentials dy vs Delta y
 */
export function evaluateLinearization(
  modelId: LinearizationModelId,
  centerA: number,
  evalX: number
): MathResult<LinearizationEvalResult> {
  try {
    const {fVal: fOfA, fPrimeVal: fPrimeOfA} = evaluateLinearizationFunctionAndDerivative(modelId, centerA);
    const {fVal: actualVal} = evaluateLinearizationFunctionAndDerivative(modelId, evalX);

    const dx = evalX - centerA;
    const linearizationVal = fOfA + fPrimeOfA * dx;
    const dy = fPrimeOfA * dx;
    const deltaY = actualVal - fOfA;
    const approxError = Math.abs(actualVal - linearizationVal);
    const relativeError = Math.abs(actualVal) > 1e-12 ? approxError / Math.abs(actualVal) : approxError;
    const percentError = relativeError * 100;

    // Generate curve and tangent points for visualization
    const meta = getLinearizationModelMeta(modelId);
    const rangeSpan = Math.max(Math.abs(dx) * 2.5, 0.6);
    const xMin = Math.max(meta.minX, centerA - rangeSpan);
    const xMax = Math.min(meta.maxX, centerA + rangeSpan);
    const sampleCount = 60;
    const stepSize = (xMax - xMin) / sampleCount;

    const curvePoints: Point2D[] = [];
    const tangentPoints: Point2D[] = [];

    for (let i = 0; i <= sampleCount; i++) {
      const curX = xMin + i * stepSize;
      try {
        const {fVal: curF} = evaluateLinearizationFunctionAndDerivative(modelId, curX);
        const curL = fOfA + fPrimeOfA * (curX - centerA);
        curvePoints.push({x: curX, y: curF});
        tangentPoints.push({x: curX, y: curL});
      } catch {
        // Skip domain violation points
      }
    }

    const formulaLatex = meta.formulaLatex;
    let linearizationLatex = `L(x) = ${fOfA.toFixed(4)} + ${fPrimeOfA.toFixed(4)}(x - ${centerA.toFixed(2)})`;

    if (modelId === 'sqrt-one-plus-x' && centerA === 0) {
      linearizationLatex = 'L(x) = 1 + \\frac{1}{2}x';
    } else if (modelId === 'cos-x' && centerA === 0) {
      linearizationLatex = 'L(x) = 1';
    } else if (modelId === 'reciprocal-one-minus-x' && centerA === 0) {
      linearizationLatex = 'L(x) = 1 + x';
    } else if (modelId === 'cube-root' && centerA === 0) {
      linearizationLatex = 'L(x) = 1 + \\frac{1}{3}x';
    } else if (modelId === 'sin-x' && centerA === 0) {
      linearizationLatex = 'L(x) = x';
    }

    const explanationTr =
      `x = ${centerA.toFixed(2)} merkezinde teğet doğrusu L(x) = ${linearizationVal.toFixed(6)} değerini verirken, ` +
      `gerçek fonksiyon f(x) = ${actualVal.toFixed(6)} değerini alır. ` +
      `Diferansiyel dy = ${dy.toFixed(6)}, gerçek değişim Δy = ${deltaY.toFixed(6)} olup yaklaşım hatası |Δy - dy| = ${approxError.toFixed(6)} (%${percentError.toFixed(3)}) seviyesindedir.`;

    const explanationEn =
      `At center x = ${centerA.toFixed(2)}, the tangent line yields L(x) = ${linearizationVal.toFixed(6)}, ` +
      `while the exact function value is f(x) = ${actualVal.toFixed(6)}. ` +
      `Differential dy = ${dy.toFixed(6)}, exact change Δy = ${deltaY.toFixed(6)}, and approximation error |Δy - dy| = ${approxError.toFixed(6)} (${percentError.toFixed(3)}%).`;

    return {
      ok: true,
      value: {
        modelId,
        centerA,
        evalX,
        dx,
        fOfA,
        fPrimeOfA,
        linearizationVal,
        actualVal,
        dy,
        deltaY,
        approxError,
        relativeError,
        percentError,
        formulaLatex,
        linearizationLatex,
        explanationTr,
        explanationEn,
        curvePoints,
        tangentPoints
      },
      issues: []
    };
  } catch (err: unknown) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'linearization.domainError',
          details: {message: err instanceof Error ? err.message : String(err)}
        }
      ]
    };
  }
}

/**
 * Propagate measurement uncertainty using differentials:
 * e.g., Sphere Volume V = 4/3 pi r^3 with radius r and uncertainty dr
 */
export function computeSphereMeasurementError(
  radius: number,
  dr: number
): MathResult<MeasurementErrorResult> {
  if (radius <= 0) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'linearization.radiusMustBePositive',
          details: {radius}
        }
      ]
    };
  }

  const computedValue = (4 / 3) * Math.PI * (radius * radius * radius);
  const differentialDy = 4 * Math.PI * (radius * radius) * dr;
  const actualNext = (4 / 3) * Math.PI * Math.pow(radius + dr, 3);
  const actualDeltaY = actualNext - computedValue;
  const absoluteError = Math.abs(actualDeltaY - differentialDy);
  const relativeError = differentialDy / computedValue; // exactly 3 * (dr / radius)
  const percentError = relativeError * 100;
  const propagatedPercentError = (dr / radius) * 100;

  const explanationTr =
    `r = ${radius.toFixed(1)} cm yarıçapında ölçülen hacim V = ${computedValue.toFixed(2)} cm³'tür. ` +
    `dr = ${dr.toFixed(2)} cm belirsizlik için diferansiyel hacim hatası dV = 4πr²dr = ${differentialDy.toFixed(2)} cm³'tür. ` +
    `Yarıçaptaki %${propagatedPercentError.toFixed(2)} hata, hacme tam olarak 3 katı (%${percentError.toFixed(2)}) olarak yayılır.`;

  const explanationEn =
    `For measured radius r = ${radius.toFixed(1)} cm, sphere volume is V = ${computedValue.toFixed(2)} cm³. ` +
    `With uncertainty dr = ${dr.toFixed(2)} cm, the differential volume error is dV = 4πr²dr = ${differentialDy.toFixed(2)} cm³. ` +
    `A ${propagatedPercentError.toFixed(2)}% radius error propagates as exactly 3× (${percentError.toFixed(2)}%) to volume.`;

  return {
    ok: true,
    value: {
      baseValue: radius,
      measurementDx: dr,
      computedValue,
      differentialDy,
      actualDeltaY,
      absoluteError,
      relativeError,
      percentError,
      propagatedPercentError,
      explanationTr,
      explanationEn
    },
    issues: []
  };
}

/**
 * Simulate First-Order Surrogate vs Actual Loss in Optimization
 * Loss landscape: L(w) = 0.5 * (w^2 - 4)^2 + 0.1 * w^2
 * First-order Taylor approximation around w_t:
 *   L_surrogate(w_t - \eta g) = L(w_t) - \eta g^2
 */
export function evaluateFirstOrderOptimizationStep(
  weight: number,
  learningRate: number
): MathResult<FirstOrderOptimizationStep> {
  // L(w) = 0.25 * w^4 - w^2 + 2
  // L'(w) = w^3 - 2w
  const loss = 0.25 * Math.pow(weight, 4) - Math.pow(weight, 2) + 2;
  const gradient = Math.pow(weight, 3) - 2 * weight;

  const nextWeightPredicted = weight - learningRate * gradient;
  const nextWeightActual = nextWeightPredicted;

  // Linear surrogate prediction: L(w - \eta g) \approx L(w) - \eta * g^2
  const surrogateLossPredicted = loss - learningRate * gradient * gradient;

  // Actual non-linear loss at the next point:
  const actualLossNext = 0.25 * Math.pow(nextWeightActual, 4) - Math.pow(nextWeightActual, 2) + 2;

  const firstOrderDiscrepancy = Math.abs(actualLossNext - surrogateLossPredicted);
  // Trust region threshold: discrepancy relative to predicted improvement
  const expectedImprovement = learningRate * gradient * gradient;
  const isInTrustRegion = expectedImprovement > 0 ? firstOrderDiscrepancy / expectedImprovement < 0.5 : true;

  const explanationTr =
    `w = ${weight.toFixed(2)} noktasında gradyan g = ${gradient.toFixed(4)}'tür. ` +
    `Öğrenme oranı η = ${learningRate.toFixed(3)} ile 1. mertebe lineer model kaybın ${surrogateLossPredicted.toFixed(4)} olacağını öngörürken, ` +
    `gerçek kayıp ${actualLossNext.toFixed(4)} oldu. ` +
    (isInTrustRegion
      ? 'Adım güven bölgesi (trust region) içinde kaldı; lineer vekil doğruluk payı yüksek.'
      : 'DİKKAT: Öğrenme oranı çok büyük! Doğrusal olmayan eğrilik lineerleştirmeyi bozdu ve sapma yarattı.');

  const explanationEn =
    `At w = ${weight.toFixed(2)}, gradient is g = ${gradient.toFixed(4)}. ` +
    `With learning rate η = ${learningRate.toFixed(3)}, the first-order linear model predicts loss = ${surrogateLossPredicted.toFixed(4)}, ` +
    `whereas actual loss is ${actualLossNext.toFixed(4)}. ` +
    (isInTrustRegion
      ? 'Step remained within trust region; linear surrogate accuracy is high.'
      : 'WARNING: Learning rate is too large! Non-linear curvature invalidated linearization, causing discrepancy.');

  return {
    ok: true,
    value: {
      weight,
      learningRate,
      loss,
      gradient,
      nextWeightPredicted,
      nextWeightActual,
      surrogateLossPredicted,
      actualLossNext,
      firstOrderDiscrepancy,
      isInTrustRegion,
      explanationTr,
      explanationEn
    },
    issues: []
  };
}
