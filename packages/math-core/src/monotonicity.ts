/**
 * Pure TypeScript Math Engine for Thomas' Calculus 13e Chapter 4.3
 * Monotonic Functions and the First Derivative Test
 * (Monoton Fonksiyonlar ve Birinci Türev Testi)
 *
 * Core Concepts:
 * 1. Monotonicity (Teorem 3 - Birinci Türev ve Artış/Azalış):
 *    Let f be continuous on [a, b] and differentiable on (a, b):
 *    - If f'(x) > 0 at each point of (a, b), then f is strictly increasing on [a, b].
 *    - If f'(x) < 0 at each point of (a, b), then f is strictly decreasing on [a, b].
 *
 * 2. The First Derivative Test for Local Extrema:
 *    Let c be a critical point of a continuous function f (f'(c) = 0 or f'(c) undefined):
 *    - If f' changes from positive to negative at c (+ -> -), f has a local maximum at c.
 *    - If f' changes from negative to positive at c (- -> +), f has a local minimum at c.
 *    - If f' does not change sign at c (+ -> + or - -> -), f has no local extremum at c (terrace/saddle).
 *
 * 3. Sign Chart (İşaret Tablosu):
 *    Dividing domain by critical points and domain boundaries into test intervals,
 *    evaluating sign of f'(x_test) in each interval.
 *
 * AI & Optimization Bridge:
 * - Gradient direction determines descent step (-eta * grad(f)).
 * - Plateaus and saddle points where f'(x) = 0 cause vanilla SGD to stall.
 * - Momentum (v_t = beta * v_{t-1} + (1 - beta) * grad) carries optimizer through flat regions.
 */

import type { MathResult, Point2D } from './index';

export type MonotonicityModelId =
  | 'cubic-poly'
  | 'rational-smooth'
  | 'cusp-fractional'
  | 'terrace-cubic';

export type MonotonicityModelMeta = Readonly<{
  id: MonotonicityModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  derivativeLatex: string;
  defaultDomainMin: number;
  defaultDomainMax: number;
  yMin: number;
  yMax: number;
  step: number;
}>;

export const MONOTONICITY_MODELS: readonly MonotonicityModelMeta[] = [
  {
    id: 'cubic-poly',
    nameTr: 'Kübik Polinom: f(x) = x³ - 3x² - 9x + 5',
    nameEn: 'Cubic Polynomial: f(x) = x³ - 3x² - 9x + 5',
    formulaLatex: 'f(x) = x^3 - 3x^2 - 9x + 5',
    derivativeLatex: "f'(x) = 3x^2 - 6x - 9 = 3(x+1)(x-3)",
    defaultDomainMin: -3.5,
    defaultDomainMax: 5.5,
    yMin: -27,
    yMax: 18,
    step: 0.1
  },
  {
    id: 'rational-smooth',
    nameTr: 'Rasyonel Fonksiyon: f(x) = x / (x² + 1)',
    nameEn: 'Rational Function: f(x) = x / (x² + 1)',
    formulaLatex: 'f(x) = \\frac{x}{x^2 + 1}',
    derivativeLatex: "f'(x) = \\frac{1 - x^2}{(x^2 + 1)^2}",
    defaultDomainMin: -4.0,
    defaultDomainMax: 4.0,
    yMin: -0.8,
    yMax: 0.8,
    step: 0.1
  },
  {
    id: 'cusp-fractional',
    nameTr: 'Keskin Nokta: f(x) = x^{4/3} - 4x^{1/3}',
    nameEn: 'Cusp/Fractional: f(x) = x^{4/3} - 4x^{1/3}',
    formulaLatex: 'f(x) = x^{4/3} - 4x^{1/3}',
    derivativeLatex: "f'(x) = \\frac{4(x-1)}{3x^{2/3}} \\; (x \\neq 0)",
    defaultDomainMin: -2.0,
    defaultDomainMax: 5.0,
    yMin: -4.5,
    yMax: 6.0,
    step: 0.1
  },
  {
    id: 'terrace-cubic',
    nameTr: 'Teras / Durgun Nokta: f(x) = x³',
    nameEn: 'Terrace / Saddle Point: f(x) = x³',
    formulaLatex: 'f(x) = x^3',
    derivativeLatex: "f'(x) = 3x^2",
    defaultDomainMin: -2.5,
    defaultDomainMax: 2.5,
    yMin: -10.0,
    yMax: 10.0,
    step: 0.1
  }
];

export function getMonotonicityModelMeta(modelId: MonotonicityModelId): MonotonicityModelMeta {
  const found = MONOTONICITY_MODELS.find((m) => m.id === modelId);
  if (!found) throw new Error(`Unknown monotonicity model: ${modelId}`);
  return found;
}

export type CriticalPointType = 'local-max' | 'local-min' | 'neither-terrace';

export type CriticalPointClassification = Readonly<{
  x: number;
  y: number;
  derivativeValue: number | null; // null if undefined
  isDifferentiable: boolean;
  leftSign: '+' | '-';
  rightSign: '+' | '-';
  type: CriticalPointType;
  labelTr: string;
  labelEn: string;
  reasonTr: string;
  reasonEn: string;
}>;

export type IntervalSign = Readonly<{
  intervalStart: number;
  intervalEnd: number;
  testPoint: number;
  derivativeAtTestPoint: number;
  sign: '+' | '-';
  behaviorTr: 'Artan' | 'Azalan';
  behaviorEn: 'Increasing' | 'Decreasing';
  intervalLabelTr: string;
  intervalLabelEn: string;
}>;

export type MonotonicityEvaluationResult = Readonly<{
  modelId: MonotonicityModelId;
  domainMin: number;
  domainMax: number;
  criticalPoints: readonly CriticalPointClassification[];
  intervals: readonly IntervalSign[];
  curvePoints: readonly Point2D[];
  derivativeCurvePoints: readonly Point2D[];
  summaryTr: string;
  summaryEn: string;
}>;

export type MomentumSimulationStep = Readonly<{
  iteration: number;
  w: number;
  loss: number;
  gradient: number;
  velocity: number;
}>;

export type MomentumSimulationResult = Readonly<{
  initialW: number;
  learningRate: number;
  momentumBeta: number;
  vanillaSteps: readonly MomentumSimulationStep[];
  momentumSteps: readonly MomentumSimulationStep[];
  vanillaStalled: boolean;
  momentumEscaped: boolean;
  explanationTr: string;
  explanationEn: string;
}>;

/**
 * Evaluates function value and derivative for monotonicity models.
 */
export function evaluateMonotonicityFunction(
  modelId: MonotonicityModelId,
  x: number
): { y: number; derivative: number | null } {
  switch (modelId) {
    case 'cubic-poly': {
      const y = x * x * x - 3 * x * x - 9 * x + 5;
      const derivative = 3 * x * x - 6 * x - 9;
      return { y, derivative };
    }
    case 'rational-smooth': {
      const denom = x * x + 1;
      const y = x / denom;
      const derivative = (1 - x * x) / (denom * denom);
      return { y, derivative };
    }
    case 'cusp-fractional': {
      // f(x) = x^(4/3) - 4 * x^(1/3)
      const cbrt = Math.cbrt(x);
      const y = cbrt * cbrt * cbrt * cbrt - 4 * cbrt;
      if (Math.abs(x) < 1e-9) {
        return { y: 0, derivative: null }; // Undefined at x=0
      }
      const x23 = cbrt * cbrt;
      const derivative = (4 * (x - 1)) / (3 * x23);
      return { y, derivative };
    }
    case 'terrace-cubic': {
      const y = x * x * x;
      const derivative = 3 * x * x;
      return { y, derivative };
    }
  }
}

/**
 * Returns raw known critical point x-coordinates for model within domain.
 */
export function getModelCriticalAbscissas(
  modelId: MonotonicityModelId,
  domainMin: number,
  domainMax: number
): readonly number[] {
  let candidates: number[] = [];
  switch (modelId) {
    case 'cubic-poly':
      // 3(x+1)(x-3) = 0 => x = -1, 3
      candidates = [-1, 3];
      break;
    case 'rational-smooth':
      // 1 - x^2 = 0 => x = -1, 1
      candidates = [-1, 1];
      break;
    case 'cusp-fractional':
      // x = 0 (undefined derivative), x = 1 (derivative = 0)
      candidates = [0, 1];
      break;
    case 'terrace-cubic':
      // 3x^2 = 0 => x = 0
      candidates = [0];
      break;
  }

  return candidates.filter((c) => c > domainMin + 1e-6 && c < domainMax - 1e-6).sort((a, b) => a - b);
}

/**
 * Full monotonicity analysis of model over [domainMin, domainMax].
 */
export function evaluateMonotonicity(
  modelId: MonotonicityModelId,
  domainMin: number,
  domainMax: number
): MathResult<MonotonicityEvaluationResult> {
  if (domainMin >= domainMax) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'monotonicity.invalidDomain',
          details: { domainMin, domainMax }
        }
      ]
    };
  }

  const critAbscissas = getModelCriticalAbscissas(modelId, domainMin, domainMax);

  // Partition boundaries: [domainMin, ...critAbscissas, domainMax]
  const boundaries = [domainMin, ...critAbscissas, domainMax];

  const intervals: IntervalSign[] = [];
  for (let i = 0; i < boundaries.length - 1; i++) {
    const start = boundaries[i];
    const end = boundaries[i + 1];
    if (start === undefined || end === undefined) continue;
    const mid = (start + end) / 2;

    const { derivative } = evaluateMonotonicityFunction(modelId, mid);
    const dVal = derivative ?? 0;
    const sign: '+' | '-' = dVal >= 0 ? '+' : '-';
    const behaviorTr = sign === '+' ? 'Artan' : 'Azalan';
    const behaviorEn = sign === '+' ? 'Increasing' : 'Decreasing';

    intervals.push({
      intervalStart: start,
      intervalEnd: end,
      testPoint: mid,
      derivativeAtTestPoint: dVal,
      sign,
      behaviorTr,
      behaviorEn,
      intervalLabelTr: `(${start.toFixed(2)}, ${end.toFixed(2)})`,
      intervalLabelEn: `(${start.toFixed(2)}, ${end.toFixed(2)})`
    });
  }

  // Classify each critical point via First Derivative Test
  const criticalPoints: CriticalPointClassification[] = [];
  for (let idx = 0; idx < critAbscissas.length; idx++) {
    const c = critAbscissas[idx];
    if (c === undefined) continue;

    const leftInterval = intervals[idx];
    const rightInterval = intervals[idx + 1];

    const leftSign = leftInterval?.sign ?? '+';
    const rightSign = rightInterval?.sign ?? '+';

    let type: CriticalPointType = 'neither-terrace';
    let labelTr = 'Ekstremum Yok (Teras/Eyer)';
    let labelEn = 'No Extremum (Terrace/Saddle)';
    let reasonTr = `f' işareti değişmedi (${leftSign} → ${rightSign}).`;
    let reasonEn = `f' did not change sign (${leftSign} → ${rightSign}).`;

    if (leftSign === '+' && rightSign === '-') {
      type = 'local-max';
      labelTr = 'Yerel Maksimum';
      labelEn = 'Local Maximum';
      reasonTr = "f' pozitiften negatife (+ → -) geçti; tepe oluştu.";
      reasonEn = "f' changed from positive to negative (+ → -); peak formed.";
    } else if (leftSign === '-' && rightSign === '+') {
      type = 'local-min';
      labelTr = 'Yerel Minimum';
      labelEn = 'Local Minimum';
      reasonTr = "f' negatiften pozitife (- → +) geçti; çukur oluştu.";
      reasonEn = "f' changed from negative to positive (- → +); valley formed.";
    }

    const { y, derivative } = evaluateMonotonicityFunction(modelId, c);

    criticalPoints.push({
      x: c,
      y,
      derivativeValue: derivative,
      isDifferentiable: derivative !== null,
      leftSign,
      rightSign,
      type,
      labelTr,
      labelEn,
      reasonTr,
      reasonEn
    });
  }

  // Sample points for curve plotting (80 samples)
  const sampleCount = 80;
  const step = (domainMax - domainMin) / sampleCount;
  const curvePoints: Point2D[] = [];
  const derivativeCurvePoints: Point2D[] = [];

  for (let i = 0; i <= sampleCount; i++) {
    const x = domainMin + i * step;
    const { y, derivative } = evaluateMonotonicityFunction(modelId, x);
    curvePoints.push({ x, y });
    if (derivative !== null && Number.isFinite(derivative)) {
      derivativeCurvePoints.push({ x, y: derivative });
    }
  }

  const maxCount = criticalPoints.filter((p) => p.type === 'local-max').length;
  const minCount = criticalPoints.filter((p) => p.type === 'local-min').length;
  const neitherCount = criticalPoints.filter((p) => p.type === 'neither-terrace').length;

  const summaryTr =
    `[${domainMin.toFixed(1)}, ${domainMax.toFixed(1)}] aralığında ${critAbscissas.length} kritik nokta tespit edildi. ` +
    `Birinci Türev Testine göre: ${maxCount} yerel maksimum, ${minCount} yerel minimum, ${neitherCount} ekstremumsuz teras/durgun nokta bulundu. ` +
    `Fonksiyon ${intervals.filter((i) => i.sign === '+').length} aralıkta artan, ${intervals.filter((i) => i.sign === '-').length} aralıkta azalandır.`;

  const summaryEn =
    `Identified ${critAbscissas.length} critical point(s) on [${domainMin.toFixed(1)}, ${domainMax.toFixed(1)}]. ` +
    `First Derivative Test classified: ${maxCount} local maximum, ${minCount} local minimum, ${neitherCount} terrace/saddle point(s). ` +
    `Function is increasing on ${intervals.filter((i) => i.sign === '+').length} interval(s) and decreasing on ${intervals.filter((i) => i.sign === '-').length} interval(s).`;

  return {
    ok: true,
    value: {
      modelId,
      domainMin,
      domainMax,
      criticalPoints,
      intervals,
      curvePoints,
      derivativeCurvePoints,
      summaryTr,
      summaryEn
    },
    issues: []
  };
}

/**
 * Simulates Vanilla Gradient Descent vs Momentum on a plateau / terrace loss landscape:
 * Loss: f(w) = w^3 or w^4 with flat region around w=0.
 * When w enters plateau, vanilla SGD |grad| -> 0 and stalls, while momentum accelerates through.
 */
export function simulateGradientDescentAndMomentum(
  initialW: number = 2.0,
  learningRate: number = 0.05,
  momentumBeta: number = 0.85,
  maxIterations: number = 20
): MathResult<MomentumSimulationResult> {
  if (learningRate <= 0 || momentumBeta < 0 || momentumBeta >= 1 || maxIterations <= 0) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'monotonicity.invalidOptimizerParams',
          details: { learningRate, momentumBeta, maxIterations }
        }
      ]
    };
  }

  // Loss landscape with flat terrace: f(w) = w^3 (or loss toward target w=-2)
  // Let loss L(w) = 0.25 * w^4 - 0.5 * w^2 + 0.1 * w or terrace f(w) = 0.1 * w^3
  // Here we use the textbook terrace function f(w) = 0.1 * w^3: grad = 0.3 * w^2.
  // Objective is minimizing f(w). Gradient is always positive for w != 0, so negative gradient pushes w leftwards.
  // At w ~ 0, grad ~ 0.
  const lossFn = (w: number) => 0.1 * w * w * w;
  const gradFn = (w: number) => 0.3 * w * w;

  const vanillaSteps: MomentumSimulationStep[] = [];
  let wVanilla = initialW;
  for (let t = 0; t < maxIterations; t++) {
    const loss = lossFn(wVanilla);
    const grad = gradFn(wVanilla);
    vanillaSteps.push({
      iteration: t,
      w: wVanilla,
      loss,
      gradient: grad,
      velocity: 0
    });
    // Vanilla update: w = w - eta * grad
    wVanilla = wVanilla - learningRate * grad;
  }

  const momentumSteps: MomentumSimulationStep[] = [];
  let wMom = initialW;
  let velocity = 0;
  for (let t = 0; t < maxIterations; t++) {
    const loss = lossFn(wMom);
    const grad = gradFn(wMom);
    // Momentum update:
    // v = beta * v + grad
    // w = w - eta * v
    velocity = momentumBeta * velocity + grad;
    momentumSteps.push({
      iteration: t,
      w: wMom,
      loss,
      gradient: grad,
      velocity
    });
    wMom = wMom - learningRate * velocity;
  }

  const lastVanillaW = vanillaSteps[vanillaSteps.length - 1]?.w ?? initialW;
  const lastMomW = momentumSteps[momentumSteps.length - 1]?.w ?? initialW;
  const step10 = vanillaSteps[10]?.w ?? lastVanillaW;

  // If vanilla slowed down near 0 (w > -0.2), while momentum pushed well past plateau
  const vanillaStalled = Math.abs(lastVanillaW) < 0.8 && Math.abs(step10 - lastVanillaW) < 0.15;
  const momentumEscaped = lastMomW < lastVanillaW - 0.5;

  const explanationTr =
    `Başlangıç w = ${initialW.toFixed(2)} noktasından başlandığında, birinci türev f'(w) = 3w² değeri ` +
    `w = 0 teras noktasına yaklaştıkça sıfıra yaklaşır. Standart gradyan inişi (SGD) türev sıfırlandığı için düzlükte takılır (Son w = ${lastVanillaW.toFixed(2)}). ` +
    `Momentum (β = ${momentumBeta.toFixed(2)}) geçmiş hız birikimini koruyarak f'(0)=0 eyer/teras engelini hızla aşar ve azalmaya devam eder (Son w = ${lastMomW.toFixed(2)}).`;

  const explanationEn =
    `Starting from w = ${initialW.toFixed(2)}, the first derivative f'(w) = 3w² approaches 0 ` +
    `as it nears the terrace point w = 0. Vanilla SGD stalls because the gradient vanishes (Final w = ${lastVanillaW.toFixed(2)}). ` +
    `Momentum (β = ${momentumBeta.toFixed(2)}) retains velocity history, traversing through the f'(0)=0 plateau (Final w = ${lastMomW.toFixed(2)}).`;

  return {
    ok: true,
    value: {
      initialW,
      learningRate,
      momentumBeta,
      vanillaSteps,
      momentumSteps,
      vanillaStalled,
      momentumEscaped,
      explanationTr,
      explanationEn
    },
    issues: []
  };
}
