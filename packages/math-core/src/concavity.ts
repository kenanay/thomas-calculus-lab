/**
 * Pure TypeScript Math Engine for Thomas' Calculus 13e Chapter 4.4
 * Concavity and Curve Sketching
 * (Dışbükeylik ve Eğri Çizimi)
 *
 * Core Concepts:
 * 1. Definition of Concavity (Dışbükeylik / Konkavlık):
 *    Let y = f(x) be differentiable on an open interval I:
 *    - Concave Up (Yukarı Dışbükey): If f' is increasing on I (f''(x) > 0).
 *      Tangent lines lie below the curve ("holds water").
 *    - Concave Down (Aşağı Dışbükey): If f' is decreasing on I (f''(x) < 0).
 *      Tangent lines lie above the curve ("spills water").
 *
 * 2. Second Derivative Test for Concavity (İkinci Türev ile Dışbükeylik):
 *    - f''(x) > 0 on I => f is concave up on I.
 *    - f''(x) < 0 on I => f is concave down on I.
 *
 * 3. Point of Inflection (Dönüm / Büküm Noktası):
 *    A point (c, f(c)) where the graph has a tangent line and the concavity changes.
 *    At an inflection point, f''(c) = 0 or f''(c) does not exist.
 *
 * 4. Second Derivative Test for Local Extrema (Teorem 5):
 *    Suppose f''(x) is continuous on an open interval containing c, and f'(c) = 0:
 *    - If f''(c) < 0, f has a local maximum at x = c.
 *    - If f''(c) > 0, f has a local minimum at x = c.
 *    - If f''(c) = 0, the test is inconclusive (must use the First Derivative Test!).
 *
 * AI & Optimization Bridge:
 * - Second-order optimization (Newton-Raphson & Hessian):
 *   w_{t+1} = w_t - [f''(w_t)]^{-1} * f'(w_t).
 *   Quadratic landscapes reach exact optimum in 1 step regardless of steepness,
 *   overcoming the ill-conditioned curvature oscillations of vanilla Gradient Descent.
 */

import type { MathResult, Point2D } from './index';

export type ConcavityModelId =
  | 'quartic-w'
  | 'cubic-classic'
  | 'rational-bell'
  | 'power-inconclusive';

export type ConcavityModelMeta = Readonly<{
  id: ConcavityModelId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  firstDerivativeLatex: string;
  secondDerivativeLatex: string;
  defaultDomainMin: number;
  defaultDomainMax: number;
  yMin: number;
  yMax: number;
  step: number;
}>;

export const CONCAVITY_MODELS: readonly ConcavityModelMeta[] = [
  {
    id: 'quartic-w',
    nameTr: 'Dördüncü Derece: f(x) = x⁴ - 4x³ + 10',
    nameEn: 'Quartic Polynomial: f(x) = x⁴ - 4x³ + 10',
    formulaLatex: 'f(x) = x^4 - 4x^3 + 10',
    firstDerivativeLatex: "f'(x) = 4x^2(x - 3)",
    secondDerivativeLatex: "f''(x) = 12x(x - 2)",
    defaultDomainMin: -1.5,
    defaultDomainMax: 4.5,
    yMin: -25,
    yMax: 30,
    step: 0.1
  },
  {
    id: 'cubic-classic',
    nameTr: 'Klasik Kübik: f(x) = x³ - 3x',
    nameEn: 'Classic Cubic: f(x) = x³ - 3x',
    formulaLatex: 'f(x) = x^3 - 3x',
    firstDerivativeLatex: "f'(x) = 3(x^2 - 1)",
    secondDerivativeLatex: "f''(x) = 6x",
    defaultDomainMin: -2.5,
    defaultDomainMax: 2.5,
    yMin: -5,
    yMax: 5,
    step: 0.1
  },
  {
    id: 'rational-bell',
    nameTr: 'Rasyonel Çan Eğrisi: f(x) = 1 / (x² + 1)',
    nameEn: 'Rational Bell Curve: f(x) = 1 / (x² + 1)',
    formulaLatex: 'f(x) = \\frac{1}{x^2 + 1}',
    firstDerivativeLatex: "f'(x) = \\frac{-2x}{(x^2 + 1)^2}",
    secondDerivativeLatex: "f''(x) = \\frac{6x^2 - 2}{(x^2 + 1)^3}",
    defaultDomainMin: -3.0,
    defaultDomainMax: 3.0,
    yMin: -0.2,
    yMax: 1.2,
    step: 0.1
  },
  {
    id: 'power-inconclusive',
    nameTr: 'Kararsızlık Örneği: f(x) = x⁴',
    nameEn: 'Inconclusive Case: f(x) = x⁴',
    formulaLatex: 'f(x) = x^4',
    firstDerivativeLatex: "f'(x) = 4x^3",
    secondDerivativeLatex: "f''(x) = 12x^2",
    defaultDomainMin: -2.0,
    defaultDomainMax: 2.0,
    yMin: -1.0,
    yMax: 16.0,
    step: 0.1
  }
];

export function getConcavityModelMeta(modelId: ConcavityModelId): ConcavityModelMeta {
  const found = CONCAVITY_MODELS.find((m) => m.id === modelId);
  if (!found) throw new Error(`Unknown concavity model: ${modelId}`);
  return found;
}

export type SecondDerivativeTestResult =
  | 'local-max'
  | 'local-min'
  | 'inconclusive';

export type CriticalPointAnalysis = Readonly<{
  x: number;
  y: number;
  fPrime: number;
  fDoublePrime: number;
  testResult: SecondDerivativeTestResult;
  labelTr: string;
  labelEn: string;
  explanationTr: string;
  explanationEn: string;
}>;

export type InflectionPoint = Readonly<{
  x: number;
  y: number;
  fDoublePrime: number;
  leftConcavity: 'up' | 'down';
  rightConcavity: 'up' | 'down';
  labelTr: string;
  labelEn: string;
  explanationTr: string;
  explanationEn: string;
}>;

export type ConcavityInterval = Readonly<{
  intervalStart: number;
  intervalEnd: number;
  testPoint: number;
  fDoublePrimeAtTest: number;
  concavity: 'up' | 'down';
  labelTr: string;
  labelEn: string;
  tangentPositionTr: string;
  tangentPositionEn: string;
}>;

export type ConcavityEvaluationResult = Readonly<{
  modelId: ConcavityModelId;
  domainMin: number;
  domainMax: number;
  criticalPoints: readonly CriticalPointAnalysis[];
  inflectionPoints: readonly InflectionPoint[];
  intervals: readonly ConcavityInterval[];
  curvePoints: readonly Point2D[];
  firstDerivativePoints: readonly Point2D[];
  secondDerivativePoints: readonly Point2D[];
  summaryTr: string;
  summaryEn: string;
}>;

export type NewtonSimulationStep = Readonly<{
  iteration: number;
  w: number;
  loss: number;
  gradient: number;
  hessian: number;
}>;

export type NewtonVsGradientResult = Readonly<{
  initialW: number;
  curvatureA: number;
  learningRateEta: number;
  newtonSteps: readonly NewtonSimulationStep[];
  gradientSteps: readonly NewtonSimulationStep[];
  explanationTr: string;
  explanationEn: string;
}>;

/**
 * Evaluates function value, first derivative, and second derivative.
 */
export function evaluateConcavityFunction(
  modelId: ConcavityModelId,
  x: number
): { y: number; fPrime: number; fDoublePrime: number } {
  switch (modelId) {
    case 'quartic-w': {
      const y = x * x * x * x - 4 * x * x * x + 10;
      const fPrime = 4 * x * x * x - 12 * x * x;
      const fDoublePrime = 12 * x * x - 24 * x;
      return { y, fPrime, fDoublePrime };
    }
    case 'cubic-classic': {
      const y = x * x * x - 3 * x;
      const fPrime = 3 * x * x - 3;
      const fDoublePrime = 6 * x;
      return { y, fPrime, fDoublePrime };
    }
    case 'rational-bell': {
      const denom = x * x + 1;
      const y = 1 / denom;
      const fPrime = (-2 * x) / (denom * denom);
      const fDoublePrime = (6 * x * x - 2) / (denom * denom * denom);
      return { y, fPrime, fDoublePrime };
    }
    case 'power-inconclusive': {
      const y = x * x * x * x;
      const fPrime = 4 * x * x * x;
      const fDoublePrime = 12 * x * x;
      return { y, fPrime, fDoublePrime };
    }
  }
}

/**
 * Returns exact critical points (roots of f'(x) = 0) within domain.
 */
export function getConcavityCriticalAbscissas(
  modelId: ConcavityModelId,
  domainMin: number,
  domainMax: number
): readonly number[] {
  let candidates: number[] = [];
  switch (modelId) {
    case 'quartic-w':
      // 4x^2(x - 3) = 0 => x = 0, 3
      candidates = [0, 3];
      break;
    case 'cubic-classic':
      // 3(x^2 - 1) = 0 => x = -1, 1
      candidates = [-1, 1];
      break;
    case 'rational-bell':
      // -2x = 0 => x = 0
      candidates = [0];
      break;
    case 'power-inconclusive':
      // 4x^3 = 0 => x = 0
      candidates = [0];
      break;
  }

  return candidates.filter((c) => c > domainMin + 1e-6 && c < domainMax - 1e-6).sort((a, b) => a - b);
}

/**
 * Returns exact candidate inflection point abscissas (roots of f''(x) = 0) within domain.
 */
export function getInflectionAbscissas(
  modelId: ConcavityModelId,
  domainMin: number,
  domainMax: number
): readonly number[] {
  let candidates: number[] = [];
  switch (modelId) {
    case 'quartic-w':
      // 12x(x - 2) = 0 => x = 0, 2
      candidates = [0, 2];
      break;
    case 'cubic-classic':
      // 6x = 0 => x = 0
      candidates = [0];
      break;
    case 'rational-bell':
      // 6x^2 - 2 = 0 => x = +/- 1/sqrt(3)
      candidates = [-1 / Math.sqrt(3), 1 / Math.sqrt(3)];
      break;
    case 'power-inconclusive':
      // 12x^2 = 0 => x = 0, BUT f'' does not change sign (>=0 everywhere) => no inflection!
      candidates = [];
      break;
  }

  return candidates.filter((c) => c > domainMin + 1e-6 && c < domainMax - 1e-6).sort((a, b) => a - b);
}

/**
 * Full concavity, inflection, and 2nd derivative test evaluation.
 */
export function evaluateConcavity(
  modelId: ConcavityModelId,
  domainMin: number,
  domainMax: number
): MathResult<ConcavityEvaluationResult> {
  if (domainMin >= domainMax) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'concavity.invalidDomain',
          details: { domainMin, domainMax }
        }
      ]
    };
  }

  const critAbscissas = getConcavityCriticalAbscissas(modelId, domainMin, domainMax);
  const inflAbscissas = getInflectionAbscissas(modelId, domainMin, domainMax);

  // Classify critical points via Second Derivative Test (Theorem 5)
  const criticalPoints: CriticalPointAnalysis[] = [];
  for (let i = 0; i < critAbscissas.length; i++) {
    const c = critAbscissas[i];
    if (c === undefined) continue;

    const { y, fPrime, fDoublePrime } = evaluateConcavityFunction(modelId, c);

    let testResult: SecondDerivativeTestResult = 'inconclusive';
    let labelTr = 'Test Kararsız (f\'\'(c) = 0)';
    let labelEn = 'Test Inconclusive (f\'\'(c) = 0)';
    let explanationTr = 'f\'\'(c) = 0 olduğundan 2. Türev Testi kararsızdır; 1. Türev Testine başvurulmalıdır.';
    let explanationEn = 'Since f\'\'(c) = 0, the 2nd Derivative Test is inconclusive; fall back to the 1st Derivative Test.';

    if (fDoublePrime > 1e-5) {
      testResult = 'local-min';
      labelTr = 'Yerel Minimum (f\'\'(c) > 0)';
      labelEn = 'Local Minimum (f\'\'(c) > 0)';
      explanationTr = `f'(c) = 0 ve f''(c) = ${fDoublePrime.toFixed(2)} > 0 olduğundan çanak yukarı dönüktür; yerel minimumdur.`;
      explanationEn = `f'(c) = 0 and f''(c) = ${fDoublePrime.toFixed(2)} > 0 (concave up); local minimum confirmed.`;
    } else if (fDoublePrime < -1e-5) {
      testResult = 'local-max';
      labelTr = 'Yerel Maksimum (f\'\'(c) < 0)';
      labelEn = 'Local Maximum (f\'\'(c) < 0)';
      explanationTr = `f'(c) = 0 ve f''(c) = ${fDoublePrime.toFixed(2)} < 0 olduğundan çanak aşağı dönüktür; yerel maksimumdur.`;
      explanationEn = `f'(c) = 0 and f''(c) = ${fDoublePrime.toFixed(2)} < 0 (concave down); local maximum confirmed.`;
    }

    criticalPoints.push({
      x: c,
      y,
      fPrime,
      fDoublePrime,
      testResult,
      labelTr,
      labelEn,
      explanationTr,
      explanationEn
    });
  }

  // Inflection Points
  const inflectionPoints: InflectionPoint[] = [];
  for (let i = 0; i < inflAbscissas.length; i++) {
    const c = inflAbscissas[i];
    if (c === undefined) continue;

    const { y, fDoublePrime } = evaluateConcavityFunction(modelId, c);
    const leftVal = evaluateConcavityFunction(modelId, c - 0.2).fDoublePrime;
    const rightVal = evaluateConcavityFunction(modelId, c + 0.2).fDoublePrime;

    const leftConcavity: 'up' | 'down' = leftVal >= 0 ? 'up' : 'down';
    const rightConcavity: 'up' | 'down' = rightVal >= 0 ? 'up' : 'down';

    inflectionPoints.push({
      x: c,
      y,
      fDoublePrime,
      leftConcavity,
      rightConcavity,
      labelTr: `Büküm / Dönüm Noktası (${c.toFixed(2)}, ${y.toFixed(2)})`,
      labelEn: `Point of Inflection (${c.toFixed(2)}, ${y.toFixed(2)})`,
      explanationTr: `f''(c) = 0 ve konkavlık ${leftConcavity === 'up' ? 'Yukarı' : 'Aşağı'} yönden ${rightConcavity === 'up' ? 'Yukarı' : 'Aşağı'} yöne değişti.`,
      explanationEn: `f''(c) = 0 and concavity changed from ${leftConcavity} to ${rightConcavity}.`
    });
  }

  // Concavity intervals partitioned by inflection points
  const boundaries = [domainMin, ...inflAbscissas, domainMax];
  const intervals: ConcavityInterval[] = [];
  for (let i = 0; i < boundaries.length - 1; i++) {
    const start = boundaries[i];
    const end = boundaries[i + 1];
    if (start === undefined || end === undefined) continue;

    const mid = (start + end) / 2;
    const { fDoublePrime } = evaluateConcavityFunction(modelId, mid);
    const concavity: 'up' | 'down' = fDoublePrime >= 0 ? 'up' : 'down';

    intervals.push({
      intervalStart: start,
      intervalEnd: end,
      testPoint: mid,
      fDoublePrimeAtTest: fDoublePrime,
      concavity,
      labelTr: `(${start.toFixed(2)}, ${end.toFixed(2)})`,
      labelEn: `(${start.toFixed(2)}, ${end.toFixed(2)})`,
      tangentPositionTr: concavity === 'up' ? 'Teğetler Eğrinin Altında' : 'Teğetler Eğrinin Üstünde',
      tangentPositionEn: concavity === 'up' ? 'Tangents Lie Below Curve' : 'Tangents Lie Above Curve'
    });
  }

  // Sample points for 3 curves (80 samples)
  const sampleCount = 80;
  const step = (domainMax - domainMin) / sampleCount;
  const curvePoints: Point2D[] = [];
  const firstDerivativePoints: Point2D[] = [];
  const secondDerivativePoints: Point2D[] = [];

  for (let i = 0; i <= sampleCount; i++) {
    const x = domainMin + i * step;
    const { y, fPrime, fDoublePrime } = evaluateConcavityFunction(modelId, x);
    curvePoints.push({ x, y });
    firstDerivativePoints.push({ x, y: fPrime });
    secondDerivativePoints.push({ x, y: fDoublePrime });
  }

  const summaryTr =
    `[${domainMin.toFixed(1)}, ${domainMax.toFixed(1)}] üzerinde ${criticalPoints.length} kritik nokta ve ` +
    `${inflectionPoints.length} büküm noktası tespit edildi. ` +
    `2. Türev Testi: ${criticalPoints.filter((p) => p.testResult === 'local-min').length} yerel minimum, ` +
    `${criticalPoints.filter((p) => p.testResult === 'local-max').length} yerel maksimum, ` +
    `${criticalPoints.filter((p) => p.testResult === 'inconclusive').length} kararsız sonuç üretti.`;

  const summaryEn =
    `Identified ${criticalPoints.length} critical point(s) and ${inflectionPoints.length} inflection point(s) on [${domainMin.toFixed(1)}, ${domainMax.toFixed(1)}]. ` +
    `2nd Derivative Test yielded: ${criticalPoints.filter((p) => p.testResult === 'local-min').length} local minimum, ` +
    `${criticalPoints.filter((p) => p.testResult === 'local-max').length} local maximum, ` +
    `${criticalPoints.filter((p) => p.testResult === 'inconclusive').length} inconclusive.`;

  return {
    ok: true,
    value: {
      modelId,
      domainMin,
      domainMax,
      criticalPoints,
      inflectionPoints,
      intervals,
      curvePoints,
      firstDerivativePoints,
      secondDerivativePoints,
      summaryTr,
      summaryEn
    },
    issues: []
  };
}

/**
 * Simulates Newton-Raphson vs. Gradient Descent on quadratic loss:
 * Loss: f(w) = 0.5 * curvatureA * w^2.
 * f'(w) = curvatureA * w.
 * f''(w) = curvatureA.
 * Newton step: w_new = w - f'/f'' = w - (curvatureA * w)/curvatureA = 0 (exact minimum in 1 step!).
 * Gradient Descent step: w_new = w - eta * (curvatureA * w) = (1 - eta * curvatureA) * w.
 */
export function simulateNewtonVsGradientDescent(
  initialW: number = 3.0,
  curvatureA: number = 8.0,
  learningRateEta: number = 0.08,
  steps: number = 6
): MathResult<NewtonVsGradientResult> {
  if (curvatureA <= 0 || learningRateEta <= 0 || steps <= 0) {
    return {
      ok: false,
      issues: [
        {
          code: 'DOMAIN',
          messageKey: 'concavity.invalidNewtonParams',
          details: { curvatureA, learningRateEta, steps }
        }
      ]
    };
  }

  const lossFn = (w: number) => 0.5 * curvatureA * w * w;
  const gradFn = (w: number) => curvatureA * w;
  const hessian = curvatureA;

  // Newton-Raphson: reaches optimum in step 1!
  const newtonSteps: NewtonSimulationStep[] = [];
  let wNewt = initialW;
  for (let t = 0; t <= steps; t++) {
    newtonSteps.push({
      iteration: t,
      w: wNewt,
      loss: lossFn(wNewt),
      gradient: gradFn(wNewt),
      hessian
    });
    if (t < steps) {
      // Newton update: w = w - grad / hessian
      wNewt = wNewt - gradFn(wNewt) / hessian;
    }
  }

  // Gradient Descent:
  const gradientSteps: NewtonSimulationStep[] = [];
  let wGrad = initialW;
  for (let t = 0; t <= steps; t++) {
    gradientSteps.push({
      iteration: t,
      w: wGrad,
      loss: lossFn(wGrad),
      gradient: gradFn(wGrad),
      hessian
    });
    if (t < steps) {
      wGrad = wGrad - learningRateEta * gradFn(wGrad);
    }
  }

  const finalGradW = gradientSteps[gradientSteps.length - 1]?.w ?? 0;
  const finalNewtW = newtonSteps[newtonSteps.length - 1]?.w ?? 0;

  const explanationTr =
    `Eğriliği yüksek dar bir vadide (A = ${curvatureA.toFixed(1)}, f''(w) = ${hessian.toFixed(1)}), ` +
    `Newton-Raphson yöntemi 2. türev bilgisini kullanarak tek adımda doğrudan w = ${finalNewtW.toFixed(4)} minimumuna ulaşır. ` +
    `Birinci mertebe gradyan inişi (η = ${learningRateEta.toFixed(2)}) ise ${steps} adım sonra henüz w = ${finalGradW.toFixed(4)} seviyesindedir.`;

  const explanationEn =
    `In a steep, narrow valley (Curvature A = ${curvatureA.toFixed(1)}, f''(w) = ${hessian.toFixed(1)}), ` +
    `Newton-Raphson leverages second derivative information to reach the exact minimum w = ${finalNewtW.toFixed(4)} in a single step. ` +
    `First-order Gradient Descent (η = ${learningRateEta.toFixed(2)}) is still at w = ${finalGradW.toFixed(4)} after ${steps} iterations.`;

  return {
    ok: true,
    value: {
      initialW,
      curvatureA,
      learningRateEta,
      newtonSteps,
      gradientSteps,
      explanationTr,
      explanationEn
    },
    issues: []
  };
}
