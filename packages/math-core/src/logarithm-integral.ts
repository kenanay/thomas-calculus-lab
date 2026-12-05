/**
 * Thomas' Calculus 13e Chapter 7.1 - The Logarithm Defined as an Integral
 *
 * Implements:
 * 1. The Natural Logarithm as an Integral:
 *    - \ln(x) = \int_1^x \frac{1}{t}\,dt, \quad x > 0
 *    - \ln(1) = 0
 *    - x > 1  =>  \ln(x) > 0  (positive area under y = 1/t)
 *    - 0 < x < 1  =>  \ln(x) = -\int_x^1 \frac{1}{t}\,dt < 0  (negative signed area)
 *
 * 2. Fundamental Theorem of Calculus Derivative:
 *    - \frac{d}{dx}(\ln x) = \frac{1}{x}
 *    - Chain rule: \frac{d}{dx}(\ln u) = \frac{1}{u}\frac{du}{dx}
 *
 * 3. Algebraic Properties Proved by Calculus:
 *    - Product: \ln(ax) = \ln(a) + \ln(x) (via substitution u = t/a)
 *    - Quotient: \ln(a/b) = \ln(a) - \ln(b)
 *    - Reciprocal: \ln(1/x) = -\ln(x)
 *    - Power: \ln(x^r) = r \ln(x)
 *
 * 4. The Number e:
 *    - Defined as the number satisfying \int_1^e \frac{1}{t}\,dt = 1
 *    - e \approx 2.718281828459045
 *    - Newton-Raphson root solver: x_{k+1} = x_k(2 - \ln(x_k))
 *
 * 5. Four Canonical Models:
 *    - Model 1: ln(2) on [1, 2] (Golden Case: ln(2) \approx 0.69314718056)
 *    - Model 2: The Number e on [1, e] (Area = 1.00000000000)
 *    - Model 3: Fractional x = 0.5 on [0.5, 1] (Signed area = -ln(2) \approx -0.69314718056)
 *    - Model 4: Composite ln(x^2 + 1) with integrand 2t/(t^2 + 1) on [1, 3]
 *
 * 6. AI Bridge (Information Theory & Deep Learning):
 *    - Log-Likelihood: \sum \ln(p_i) transforms multiplicative probabilities into stable sums,
 *      preventing numerical underflow (\prod p_i \to 0).
 *    - Cross-Entropy Loss: \mathcal{L} = -\sum y_i \ln(\hat{y}_i).
 *    - Log-Sum-Exp Trick: \ln\sum e^{z_i} = c + \ln\sum e^{z_i - c} where c = \max(z_i).
 *
 * Developer: Kenan AY
 */

export type LogarithmModelId =
  | 'log-integral-ln2'
  | 'log-integral-euler-e'
  | 'log-integral-fractional'
  | 'log-integral-composite';

export type RiemannRule = 'left' | 'right' | 'midpoint' | 'trapezoid';

export interface LogarithmStrip {
  readonly index: number;
  readonly tStart: number;
  readonly tEnd: number;
  readonly tMid: number;
  readonly dt: number;
  readonly height: number;
  readonly stripArea: number;
  readonly isNegative: boolean;
}

export interface LogarithmModelDefinition {
  readonly id: LogarithmModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly shortLabelTr: string;
  readonly shortLabelEn: string;
  readonly integrandLatex: string;
  readonly integralLatex: string;
  readonly derivativeLatex: string;
  readonly defaultX: number;
  readonly minX: number;
  readonly maxX: number;
  readonly stepX: number;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly integrandFn: (t: number) => number;
  readonly exactIntegralFn: (x: number) => number;
  readonly derivativeFn: (x: number) => number;
}

export interface LogConvergenceRow {
  readonly n: number;
  readonly leftSum: number;
  readonly rightSum: number;
  readonly trapezoidSum: number;
  readonly simpsonSum: number;
  readonly exactVal: number;
  readonly simpsonError: number;
}

export interface LogPropertiesValidation {
  readonly a: number;
  readonly b: number;
  readonly r: number;
  readonly lnA: number;
  readonly lnB: number;
  readonly productLhs: number;
  readonly productRhs: number;
  readonly productDiff: number;
  readonly quotientLhs: number;
  readonly quotientRhs: number;
  readonly quotientDiff: number;
  readonly reciprocalLhs: number;
  readonly reciprocalRhs: number;
  readonly reciprocalDiff: number;
  readonly powerLhs: number;
  readonly powerRhs: number;
  readonly powerDiff: number;
}

export interface NewtonEulerStep {
  readonly step: number;
  readonly estimate: number;
  readonly lnVal: number;
  readonly error: number;
}

export interface LogAiBridgeResult {
  readonly numProbabilities: number;
  readonly probabilities: readonly number[];
  readonly naiveProduct: number;
  readonly isUnderflow: boolean;
  readonly logLikelihood: number;
  readonly crossEntropyLoss: number;
  readonly rawLogits: readonly number[];
  readonly maxLogit: number;
  readonly naiveExpSum: number;
  readonly isOverflow: boolean;
  readonly stabilizedLogSumExp: number;
  readonly normalizedProbabilities: readonly number[];
}

export interface LogarithmStateResult {
  readonly modelId: LogarithmModelId;
  readonly x: number;
  readonly lowerBound: number;
  readonly upperBound: number;
  readonly isReversed: boolean;
  readonly exactValue: number;
  readonly integrandAtX: number;
  readonly derivativeAtX: number;
  readonly simpsonValue: number;
  readonly simpsonError: number;
  readonly strips: readonly LogarithmStrip[];
  readonly convergenceRows: readonly LogConvergenceRow[];
  readonly properties: LogPropertiesValidation;
  readonly eulerEstimation: readonly NewtonEulerStep[];
}

export const EULER_E = Math.E; // ~2.718281828459045
export const LN_2 = Math.LN2;  // ~0.6931471805599453

export const LOGARITHM_MODELS: Record<LogarithmModelId, LogarithmModelDefinition> = {
  'log-integral-ln2': {
    id: 'log-integral-ln2',
    nameTr: 'Model 1: Doğal Logaritma 2 (ln 2 Altın Durum)',
    nameEn: 'Model 1: Natural Logarithm 2 (ln 2 Golden Case)',
    shortLabelTr: 'ln(2) İntegrali',
    shortLabelEn: 'ln(2) Integral',
    integrandLatex: 'f(t) = \\frac{1}{t}',
    integralLatex: '\\ln(2) = \\int_1^2 \\frac{1}{t}\\,dt \\approx 0.693147',
    derivativeLatex: '\\frac{d}{dx}(\\ln x)\\Big|_{x=2} = \\frac{1}{2} = 0.5',
    defaultX: 2.0,
    minX: 0.1,
    maxX: 5.0,
    stepX: 0.05,
    descriptionTr: "y = 1/t hiperbolü altında t = 1'den t = 2'ye kadar olan alan ln(2)'dir.",
    descriptionEn: 'The area under the hyperbola y = 1/t from t = 1 to t = 2 defines ln(2).',
    integrandFn: (t: number) => 1 / t,
    exactIntegralFn: (x: number) => Math.log(x),
    derivativeFn: (x: number) => 1 / x
  },
  'log-integral-euler-e': {
    id: 'log-integral-euler-e',
    nameTr: "Model 2: Euler Sayısı e (Alanı 1 Yapan Sayı)",
    nameEn: 'Model 2: The Number e (Unit Area Definition)',
    shortLabelTr: 'e Sayısı Tanımı',
    shortLabelEn: 'Definition of e',
    integrandLatex: 'f(t) = \\frac{1}{t}',
    integralLatex: '\\ln(e) = \\int_1^e \\frac{1}{t}\\,dt = 1.000000',
    derivativeLatex: '\\frac{d}{dx}(\\ln x)\\Big|_{x=e} = \\frac{1}{e} \\approx 0.367879',
    defaultX: EULER_E,
    minX: 0.5,
    maxX: 6.0,
    stepX: 0.05,
    descriptionTr: "y = 1/t altında t = 1'den başlayıp birikimli alanı tam 1 birim kare yapan sınır e sayısıdır.",
    descriptionEn: 'The upper limit under y = 1/t starting at t = 1 that encloses an exact area of 1 is e.',
    integrandFn: (t: number) => 1 / t,
    exactIntegralFn: (x: number) => Math.log(x),
    derivativeFn: (x: number) => 1 / x
  },
  'log-integral-fractional': {
    id: 'log-integral-fractional',
    nameTr: 'Model 3: Kesirli Aralık (0 < x < 1 Negatif Alan)',
    nameEn: 'Model 3: Fractional Range (0 < x < 1 Negative Area)',
    shortLabelTr: 'ln(0.5) Negatif Alan',
    shortLabelEn: 'ln(0.5) Negative Area',
    integrandLatex: 'f(t) = \\frac{1}{t}',
    integralLatex: '\\ln(0.5) = \\int_1^{0.5} \\frac{1}{t}\\,dt = -\\int_{0.5}^1 \\frac{1}{t}\\,dt = -\\ln(2) \\approx -0.693147',
    derivativeLatex: '\\frac{d}{dx}(\\ln x)\\Big|_{x=0.5} = \\frac{1}{0.5} = 2.0',
    defaultX: 0.5,
    minX: 0.05,
    maxX: 1.0,
    stepX: 0.05,
    descriptionTr: "0 < x < 1 aralığında integral yönü tersine döndüğünden (1'den x'e), biriken alan negatiftir.",
    descriptionEn: 'For 0 < x < 1, the integral bounds integrate backwards from 1 to x, yielding negative area.',
    integrandFn: (t: number) => 1 / t,
    exactIntegralFn: (x: number) => Math.log(x),
    derivativeFn: (x: number) => 1 / x
  },
  'log-integral-composite': {
    id: 'log-integral-composite',
    nameTr: 'Model 4: Bileşke Fonksiyon Türevi d/dx ln(x² + 1)',
    nameEn: 'Model 4: Composite Chain Rule d/dx ln(x² + 1)',
    shortLabelTr: 'ln(x² + 1) Türevi',
    shortLabelEn: 'ln(x² + 1) Derivative',
    integrandLatex: 'f(t) = \\frac{2t}{t^2 + 1}',
    integralLatex: '\\int_1^x \\frac{2t}{t^2 + 1}\\,dt = \\ln(x^2 + 1) - \\ln(2) = \\ln\\left(\\frac{x^2 + 1}{2}\\right)',
    derivativeLatex: '\\frac{d}{dx}\\ln(x^2 + 1) = \\frac{2x}{x^2 + 1}',
    defaultX: 3.0,
    minX: 0.1,
    maxX: 5.0,
    stepX: 0.1,
    descriptionTr: 'Zincir kuralı: u = x² + 1 > 0 için d/dx ln(u) = (1/u) * du/dx = 2x / (x² + 1).',
    descriptionEn: 'Chain rule: For u = x² + 1 > 0, d/dx ln(u) = (1/u) * du/dx = 2x / (x² + 1).',
    integrandFn: (t: number) => (2 * t) / (t * t + 1),
    exactIntegralFn: (x: number) => Math.log((x * x + 1) / 2),
    derivativeFn: (x: number) => (2 * x) / (x * x + 1)
  }
};

/**
 * Numerically integrates an arbitrary 1D function f(t) from a to b using Simpson's Rule with n intervals.
 * n must be an even positive integer.
 */
export function integrateSimpson(fn: (t: number) => number, a: number, b: number, n: number = 64): number {
  if (Math.abs(b - a) < 1e-14) {
    return 0;
  }
  const intervals = n % 2 === 0 ? n : n + 1;
  const dt = (b - a) / intervals;
  let sum = fn(a) + fn(b);

  for (let i = 1; i < intervals; i++) {
    const t = a + i * dt;
    const factor = i % 2 === 0 ? 2 : 4;
    sum += factor * fn(t);
  }

  return (sum * dt) / 3;
}

/**
 * Generates geometric strips for visual Riemann approximation between 1 and x.
 */
export function generateLogarithmStrips(
  integrandFn: (t: number) => number,
  x: number,
  nStrips: number,
  rule: RiemannRule = 'midpoint'
): readonly LogarithmStrip[] {
  const safeN = Math.max(2, Math.min(64, Math.floor(nStrips)));
  const a = 1.0;
  const b = Math.max(1e-4, x);
  const totalDelta = b - a;
  const dt = Math.abs(totalDelta) / safeN;
  const minT = Math.min(a, b);
  const isNegative = b < a;

  const strips: LogarithmStrip[] = [];

  for (let i = 0; i < safeN; i++) {
    const tStart = minT + i * dt;
    const tEnd = tStart + dt;
    const tMid = (tStart + tEnd) / 2;

    let sampleT: number;
    switch (rule) {
      case 'left':
        sampleT = tStart;
        break;
      case 'right':
        sampleT = tEnd;
        break;
      case 'trapezoid':
      case 'midpoint':
      default:
        sampleT = tMid;
        break;
    }

    const height = Math.max(0, integrandFn(sampleT));
    const stripArea = height * dt * (isNegative ? -1 : 1);

    strips.push({
      index: i + 1,
      tStart,
      tEnd,
      tMid,
      dt,
      height,
      stripArea,
      isNegative
    });
  }

  return strips;
}

/**
 * Computes convergence table for Riemann Left, Right, Trapezoid, and Simpson rules.
 */
export function computeLogConvergenceTable(
  integrandFn: (t: number) => number,
  exactFn: (x: number) => number,
  x: number
): readonly LogConvergenceRow[] {
  const nList = [2, 4, 8, 16, 32, 64];
  const a = 1.0;
  const b = Math.max(1e-4, x);
  const exactVal = exactFn(b);
  const sign = b >= a ? 1 : -1;
  const low = Math.min(a, b);
  const high = Math.max(a, b);
  const length = high - low;

  return nList.map((n) => {
    const dt = length / n;
    let leftSum = 0;
    let rightSum = 0;
    let trapSum = 0;

    for (let i = 0; i < n; i++) {
      const t0 = low + i * dt;
      const t1 = t0 + dt;
      const f0 = integrandFn(t0);
      const f1 = integrandFn(t1);

      leftSum += f0 * dt;
      rightSum += f1 * dt;
      trapSum += ((f0 + f1) / 2) * dt;
    }

    const simpsonSum = integrateSimpson(integrandFn, low, high, n) * sign;

    return {
      n,
      leftSum: leftSum * sign,
      rightSum: rightSum * sign,
      trapezoidSum: trapSum * sign,
      simpsonSum,
      exactVal,
      simpsonError: Math.abs(simpsonSum - exactVal)
    };
  });
}

/**
 * Verifies the 4 algebraic properties of ln(x) derived from calculus integration.
 */
export function verifyLogProperties(a: number = 2, b: number = 3, r: number = 2.5): LogPropertiesValidation {
  const safeA = Math.max(1e-4, a);
  const safeB = Math.max(1e-4, b);

  const lnA = Math.log(safeA);
  const lnB = Math.log(safeB);

  // 1. Product rule: ln(a * b) = ln(a) + ln(b)
  const productLhs = Math.log(safeA * safeB);
  const productRhs = lnA + lnB;

  // 2. Quotient rule: ln(a / b) = ln(a) - ln(b)
  const quotientLhs = Math.log(safeA / safeB);
  const quotientRhs = lnA - lnB;

  // 3. Reciprocal rule: ln(1 / a) = -ln(a)
  const reciprocalLhs = Math.log(1 / safeA);
  const reciprocalRhs = -lnA;

  // 4. Power rule: ln(a^r) = r * ln(a)
  const powerLhs = Math.log(Math.pow(safeA, r));
  const powerRhs = r * lnA;

  return {
    a: safeA,
    b: safeB,
    r,
    lnA,
    lnB,
    productLhs,
    productRhs,
    productDiff: Math.abs(productLhs - productRhs),
    quotientLhs,
    quotientRhs,
    quotientDiff: Math.abs(quotientLhs - quotientRhs),
    reciprocalLhs,
    reciprocalRhs,
    reciprocalDiff: Math.abs(reciprocalLhs - reciprocalRhs),
    powerLhs,
    powerRhs,
    powerDiff: Math.abs(powerLhs - powerRhs)
  };
}

/**
 * Calculates Euler's constant e using Newton-Raphson on g(x) = ln(x) - 1 = 0.
 * g'(x) = 1/x => x_{k+1} = x_k - (ln(x_k) - 1) / (1/x_k) = x_k * (2 - ln(x_k))
 */
export function computeNewtonEulerSteps(initialGuess: number = 2.0, maxSteps: number = 5): readonly NewtonEulerStep[] {
  const steps: NewtonEulerStep[] = [];
  let current = Math.max(0.1, initialGuess);

  for (let step = 0; step <= maxSteps; step++) {
    const lnVal = Math.log(current);
    const error = Math.abs(current - EULER_E);

    steps.push({
      step,
      estimate: current,
      lnVal,
      error
    });

    if (error < 1e-14) {
      break;
    }

    current = current * (2 - lnVal);
  }

  return steps;
}

/**
 * AI Bridge: Simulates joint likelihood underflow, negative log-likelihood (NLL) cross-entropy,
 * and the Log-Sum-Exp numerical stabilization trick.
 */
export function simulateLogAiBridge(
  probabilities: readonly number[] = [0.05, 0.02, 0.08, 0.01, 0.04, 0.03, 0.06, 0.02, 0.05, 0.01],
  rawLogits: readonly number[] = [1000.5, 1002.3, 998.1, 1004.8, 1001.2]
): LogAiBridgeResult {
  const numProbabilities = probabilities.length;

  // 1. Joint likelihood calculation (Naive product)
  let naiveProduct = 1.0;
  let logLikelihood = 0.0;
  for (const p of probabilities) {
    const safeP = Math.max(1e-12, Math.min(1.0, p));
    naiveProduct *= safeP;
    logLikelihood += Math.log(safeP);
  }

  const isUnderflow = naiveProduct === 0 || !Number.isFinite(naiveProduct) || naiveProduct < 1e-300;

  // Cross-Entropy Loss: -1/N * sum(ln p)
  const crossEntropyLoss = numProbabilities > 0 ? -logLikelihood / numProbabilities : 0;

  // 2. Log-Sum-Exp Trick for Softmax Stability
  const maxLogit = Math.max(...rawLogits);

  let naiveExpSum = 0;
  for (const z of rawLogits) {
    naiveExpSum += Math.exp(z);
  }
  const isOverflow = !Number.isFinite(naiveExpSum);

  // Stabilized: log(sum exp(z_i)) = maxLogit + log(sum exp(z_i - maxLogit))
  let stabilizedSumExp = 0;
  for (const z of rawLogits) {
    stabilizedSumExp += Math.exp(z - maxLogit);
  }
  const stabilizedLogSumExp = maxLogit + Math.log(stabilizedSumExp);

  // Normalized softmax probabilities using stabilized LSE
  const normalizedProbabilities = rawLogits.map((z) => Math.exp(z - stabilizedLogSumExp));

  return {
    numProbabilities,
    probabilities,
    naiveProduct,
    isUnderflow,
    logLikelihood,
    crossEntropyLoss,
    rawLogits,
    maxLogit,
    naiveExpSum,
    isOverflow,
    stabilizedLogSumExp,
    normalizedProbabilities
  };
}

/**
 * Main pure math calculation for Section 7.1.
 */
export function calculateLogarithmState(
  modelId: LogarithmModelId,
  xInput: number,
  nStrips: number = 16,
  rule: RiemannRule = 'midpoint'
): LogarithmStateResult {
  const model = LOGARITHM_MODELS[modelId];
  const safeX = Math.max(model.minX, Math.min(model.maxX, Number.isFinite(xInput) ? xInput : model.defaultX));

  const lowerBound = 1.0;
  const upperBound = safeX;
  const isReversed = safeX < lowerBound;

  const exactValue = model.exactIntegralFn(safeX);
  const integrandAtX = model.integrandFn(safeX);
  const derivativeAtX = model.derivativeFn(safeX);

  const simpsonValue = integrateSimpson(model.integrandFn, lowerBound, safeX, 64);
  const simpsonError = Math.abs(simpsonValue - exactValue);

  const strips = generateLogarithmStrips(model.integrandFn, safeX, nStrips, rule);
  const convergenceRows = computeLogConvergenceTable(model.integrandFn, model.exactIntegralFn, safeX);
  const properties = verifyLogProperties(2, 3, 2.5);
  const eulerEstimation = computeNewtonEulerSteps(2.0, 5);

  return {
    modelId,
    x: safeX,
    lowerBound,
    upperBound,
    isReversed,
    exactValue,
    integrandAtX,
    derivativeAtX,
    simpsonValue,
    simpsonError,
    strips,
    convergenceRows,
    properties,
    eulerEstimation
  };
}
