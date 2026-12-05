/**
 * Pure TypeScript Math Engine for Thomas' Calculus 13e Chapter 5.1
 * Area and Estimating with Finite Sums (Alan ve Sonlu Toplamlarla Tahmin, s. 299–310)
 *
 * Core Mathematical Concepts:
 * 1. The Area Problem:
 *    Estimating the area under y = f(x) >= 0 on [a, b] by partitioning [a, b]
 *    into n subintervals of equal width: dx = (b - a) / n.
 *    Partition points: x_0 = a, x_k = a + k*dx, ..., x_n = b.
 *
 * 2. Canonical Finite Sum Rules:
 *    - LRAM (Left Riemann): x_sample = x_{k-1},  L_n = sum_{k=1}^n f(x_{k-1}) * dx
 *    - RRAM (Right Riemann): x_sample = x_k,     R_n = sum_{k=1}^n f(x_k) * dx
 *    - MRAM (Midpoint Rule): x_sample = (x_{k-1} + x_k) / 2,  M_n = sum_{k=1}^n f(m_k) * dx
 *    - Trapezoidal Rule: T_n = (L_n + R_n) / 2 = sum_{k=1}^n [f(x_{k-1}) + f(x_k)] / 2 * dx
 *
 * 3. Monotonicity & Upper/Lower Sum Bounds:
 *    - If f is decreasing on [a, b]: R_n <= Exact Area <= L_n (R_n is lower, L_n is upper).
 *    - If f is increasing on [a, b]: L_n <= Exact Area <= R_n (L_n is lower, R_n is upper).
 *    - As n -> infinity (dx -> 0), both bounds converge to the exact area:
 *      lim_{n -> inf} L_n = lim_{n -> inf} R_n = Area.
 *
 * 4. Error Convergence:
 *    - LRAM and RRAM error behaves as O(1/n).
 *    - MRAM and Trapezoid errors behave as O(1/n^2), converging much faster.
 *
 * 5. AI / Machine Learning Bridge:
 *    - Area Under the Curve (AUC-ROC and AUC-PR): discrete trapezoidal integration of TPR vs FPR.
 *    - Vectorized cumulative sums and reduction (torch.cumsum, np.trapz).
 */

export type FiniteSumModelId =
  | 'thomas-parabola-inverted'
  | 'standard-parabola'
  | 'trig-sine'
  | 'velocity-distance';

export type FiniteSumMethod = 'lram' | 'rram' | 'mram' | 'trapezoid';

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface FiniteSumModelMeta {
  readonly id: FiniteSumModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly formulaLatex: string;
  readonly antiderivativeLatex: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly defaultA: number;
  readonly defaultB: number;
  readonly minA: number;
  readonly maxB: number;
  readonly defaultN: number;
  readonly exactArea: number; // for default [a, b]
  readonly isDecreasingOnDefault: boolean;
  readonly isIncreasingOnDefault: boolean;
}

export const FINITE_SUM_MODELS: readonly FiniteSumModelMeta[] = [
  {
    id: 'thomas-parabola-inverted',
    nameTr: 'Thomas Ters Parabol: f(x) = 1 - x²',
    nameEn: 'Thomas Inverted Parabola: f(x) = 1 - x²',
    formulaLatex: 'f(x) = 1 - x^2',
    antiderivativeLatex: 'F(x) = x - \\frac{x^3}{3}',
    descriptionTr: "Thomas' Calculus 13e Bölüm 5.1 s. 300'deki kanonik alan problemi. [0, 1] aralığında kesin alan 2/3 ≈ 0.666667'dir. Fonksiyon azalan olduğundan LRAM üst toplam (0.78125), RRAM alt toplamdır (0.53125).",
    descriptionEn: "The canonical area problem from Thomas' Calculus 13e §5.1 p. 300. On [0, 1], exact area is 2/3 ≈ 0.666667. Since f is decreasing, LRAM is an upper sum (0.78125) and RRAM is a lower sum (0.53125).",
    defaultA: 0.0,
    defaultB: 1.0,
    minA: 0.0,
    maxB: 1.0,
    defaultN: 4,
    exactArea: 2 / 3, // 0.6666666666666666
    isDecreasingOnDefault: true,
    isIncreasingOnDefault: false,
  },
  {
    id: 'standard-parabola',
    nameTr: 'Standart Parabol: f(x) = x²',
    nameEn: 'Standard Parabola: f(x) = x²',
    formulaLatex: 'f(x) = x^2',
    antiderivativeLatex: 'F(x) = \\frac{x^3}{3}',
    descriptionTr: '[0, 1] aralığında kesin alan 1/3 ≈ 0.333333\'tür. Fonksiyon kesin artan olduğundan LRAM alt toplam (0.21875), RRAM üst toplamdır (0.46875).',
    descriptionEn: 'On [0, 1], exact area is 1/3 ≈ 0.333333. Since f is strictly increasing, LRAM is a lower sum (0.21875) and RRAM is an upper sum (0.46875).',
    defaultA: 0.0,
    defaultB: 1.0,
    minA: 0.0,
    maxB: 2.0,
    defaultN: 4,
    exactArea: 1 / 3,
    isDecreasingOnDefault: false,
    isIncreasingOnDefault: true,
  },
  {
    id: 'trig-sine',
    nameTr: 'Sinüs Dalga Kemeri: f(x) = sin(x)',
    nameEn: 'Sine Arch: f(x) = sin(x)',
    formulaLatex: 'f(x) = \\sin(x)',
    antiderivativeLatex: 'F(x) = -\\cos(x)',
    descriptionTr: '[0, π] aralığında sinüs dalgasının altındaki kesin alan tam olarak 2.0\'dır. Orta nokta kuralı (MRAM) kavisli tepeyi olağanüstü yüksek doğrulukla yakalar.',
    descriptionEn: 'On [0, π], exact area under the sine arch is exactly 2.0. Midpoint rule (MRAM) captures the curved crest with high accuracy.',
    defaultA: 0.0,
    defaultB: Math.PI,
    minA: 0.0,
    maxB: Math.PI,
    defaultN: 6,
    exactArea: 2.0,
    isDecreasingOnDefault: false,
    isIncreasingOnDefault: false,
  },
  {
    id: 'velocity-distance',
    nameTr: 'Kinematik Hızdan Mesafe: v(t) = 3t² + 2t + 5',
    nameEn: 'Kinematics Velocity to Distance: v(t) = 3t² + 2t + 5',
    formulaLatex: 'v(t) = 3t^2 + 2t + 5',
    antiderivativeLatex: 's(t) = t^3 + t^2 + 5t',
    descriptionTr: 'Hız eğrisinin altındaki alan toplam yer değiştirmedir (katedilen yol). t ∈ [0, 2] için kesin mesafe s(2) - s(0) = 8 + 4 + 10 = 22.0 metredir.',
    descriptionEn: 'Area under the velocity curve represents total displacement (distance traveled). On t ∈ [0, 2], exact distance is s(2) - s(0) = 8 + 4 + 10 = 22.0 meters.',
    defaultA: 0.0,
    defaultB: 2.0,
    minA: 0.0,
    maxB: 3.0,
    defaultN: 4,
    exactArea: 22.0,
    isDecreasingOnDefault: false,
    isIncreasingOnDefault: true,
  },
];

export interface RectangleSlice {
  readonly index: number; // 1-indexed
  readonly xLeft: number;
  readonly xRight: number;
  readonly xSample: number;
  readonly height: number;
  readonly area: number;
  readonly yLeft: number;
  readonly yRight: number;
}

export interface FiniteSumEvaluationResult {
  readonly meta: FiniteSumModelMeta;
  readonly method: FiniteSumMethod;
  readonly a: number;
  readonly b: number;
  readonly n: number;
  readonly dx: number;
  readonly slices: readonly RectangleSlice[];
  readonly estimatedArea: number;
  readonly exactArea: number;
  readonly absoluteError: number;
  readonly relativeErrorPercent: number;
  readonly curvePoints: readonly Point2D[];
  readonly isUpperSum: boolean | null;
  readonly isLowerSum: boolean | null;
}

export interface AUCPoint {
  readonly step: number;
  readonly threshold: number;
  readonly fpr: number;
  readonly tpr: number;
  readonly sliceArea: number;
}

export interface AUCComparisonResult {
  readonly points: readonly AUCPoint[];
  readonly trapezoidalAUC: number;
  readonly idealAUC: number;
  readonly difference: number;
}

/**
 * Returns metadata for a given model ID
 */
export function getFiniteSumModel(id: FiniteSumModelId): FiniteSumModelMeta {
  const meta = FINITE_SUM_MODELS.find((m) => m.id === id);
  if (!meta) {
    throw new Error(`Unknown finite sum model ID: ${id}`);
  }
  return meta;
}

/**
 * Pure evaluation of f(x)
 */
export function evaluateFiniteSumFunction(modelId: FiniteSumModelId, x: number): number {
  switch (modelId) {
    case 'thomas-parabola-inverted':
      return 1 - x * x;
    case 'standard-parabola':
      return x * x;
    case 'trig-sine':
      return Math.sin(x);
    case 'velocity-distance':
      return 3 * x * x + 2 * x + 5;
  }
}

/**
 * Analytical antiderivative F(x) (where F'(x) = f(x))
 */
export function evaluateFiniteSumAntiderivative(modelId: FiniteSumModelId, x: number): number {
  switch (modelId) {
    case 'thomas-parabola-inverted':
      return x - (x * x * x) / 3;
    case 'standard-parabola':
      return (x * x * x) / 3;
    case 'trig-sine':
      return -Math.cos(x);
    case 'velocity-distance':
      return x * x * x + x * x + 5 * x;
  }
}

/**
 * Analytical exact area under curve between a and b: F(b) - F(a)
 */
export function evaluateExactArea(modelId: FiniteSumModelId, a: number, b: number): number {
  return evaluateFiniteSumAntiderivative(modelId, b) - evaluateFiniteSumAntiderivative(modelId, a);
}

/**
 * Calculates finite sums (LRAM, RRAM, MRAM, Trapezoid) with complete rectangle breakdown
 */
export function calculateFiniteSum(
  modelId: FiniteSumModelId,
  method: FiniteSumMethod,
  a: number,
  b: number,
  n: number,
  numCurveSamples = 160
): FiniteSumEvaluationResult {
  const meta = getFiniteSumModel(modelId);
  const clampedN = Math.max(2, Math.min(200, Math.round(n)));
  const dx = (b - a) / clampedN;

  const slices: RectangleSlice[] = [];
  let estimatedArea = 0;

  for (let k = 1; k <= clampedN; k++) {
    const xLeft = a + (k - 1) * dx;
    const xRight = a + k * dx;
    const yLeft = evaluateFiniteSumFunction(modelId, xLeft);
    const yRight = evaluateFiniteSumFunction(modelId, xRight);

    let xSample: number;
    let height: number;
    let sliceArea: number;

    if (method === 'lram') {
      xSample = xLeft;
      height = yLeft;
      sliceArea = height * dx;
    } else if (method === 'rram') {
      xSample = xRight;
      height = yRight;
      sliceArea = height * dx;
    } else if (method === 'mram') {
      xSample = (xLeft + xRight) / 2;
      height = evaluateFiniteSumFunction(modelId, xSample);
      sliceArea = height * dx;
    } else {
      // Trapezoidal rule: average height
      xSample = (xLeft + xRight) / 2;
      height = (yLeft + yRight) / 2;
      sliceArea = height * dx;
    }

    estimatedArea += sliceArea;
    slices.push({
      index: k,
      xLeft,
      xRight,
      xSample,
      height,
      area: sliceArea,
      yLeft,
      yRight,
    });
  }

  const exactArea = evaluateExactArea(modelId, a, b);
  const absoluteError = Math.abs(estimatedArea - exactArea);
  const relativeErrorPercent = exactArea !== 0 ? (absoluteError / Math.abs(exactArea)) * 100 : 0;

  // Determine whether it is an upper or lower sum
  let isUpperSum: boolean | null = null;
  let isLowerSum: boolean | null = null;

  if (meta.isDecreasingOnDefault && Math.abs(a - meta.defaultA) < 1e-4 && Math.abs(b - meta.defaultB) < 1e-4) {
    if (method === 'lram') {
      isUpperSum = true;
      isLowerSum = false;
    } else if (method === 'rram') {
      isUpperSum = false;
      isLowerSum = true;
    }
  } else if (meta.isIncreasingOnDefault && Math.abs(a - meta.defaultA) < 1e-4 && Math.abs(b - meta.defaultB) < 1e-4) {
    if (method === 'lram') {
      isUpperSum = false;
      isLowerSum = true;
    } else if (method === 'rram') {
      isUpperSum = true;
      isLowerSum = false;
    }
  }

  // Curve points for smooth background rendering
  const curvePoints: Point2D[] = [];
  const step = (b - a) / (numCurveSamples - 1);
  for (let i = 0; i < numCurveSamples; i++) {
    const x = a + i * step;
    curvePoints.push({ x, y: evaluateFiniteSumFunction(modelId, x) });
  }

  return {
    meta,
    method,
    a,
    b,
    n: clampedN,
    dx,
    slices,
    estimatedArea,
    exactArea,
    absoluteError,
    relativeErrorPercent,
    curvePoints,
    isUpperSum,
    isLowerSum,
  };
}

/**
 * AI Bridge: Area Under the Curve (AUC-ROC) discrete trapezoidal integration
 * Simulates evaluating false positive rates vs true positive rates over varying classifier thresholds.
 */
export function simulateAUCMetrics(numThresholds = 10): AUCComparisonResult {
  const steps = Math.max(4, Math.min(30, numThresholds));
  const points: AUCPoint[] = [];

  // Canonical concave ROC curve: TPR = sqrt(FPR)
  // AUC analytical: int_0^1 sqrt(x) dx = [ (2/3) x^(3/2) ]_0^1 = 2/3 ≈ 0.666667
  const idealAUC = 2 / 3;
  let trapezoidalAUC = 0;

  for (let i = 0; i <= steps; i++) {
    const fpr = i / steps; // 0.0 to 1.0
    const tpr = Math.sqrt(fpr); // standard realistic classifier ROC curve
    const threshold = 1.0 - fpr; // higher threshold = lower FPR and lower TPR

    let sliceArea = 0;
    if (i > 0) {
      const prevFpr = points[i - 1]!.fpr;
      const prevTpr = points[i - 1]!.tpr;
      const dFpr = fpr - prevFpr;
      // Trapezoidal slice
      sliceArea = ((prevTpr + tpr) / 2) * dFpr;
      trapezoidalAUC += sliceArea;
    }

    points.push({
      step: i,
      threshold,
      fpr,
      tpr,
      sliceArea,
    });
  }

  const difference = Math.abs(trapezoidalAUC - idealAUC);

  return {
    points,
    trapezoidalAUC,
    idealAUC,
    difference,
  };
}
