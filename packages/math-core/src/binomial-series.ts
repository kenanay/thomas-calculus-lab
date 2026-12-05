export type BinomialSeriesModelId =
  | 'sqrt-binomial'
  | 'inv-sqrt-binomial'
  | 'cbrt-binomial'
  | 'gaussian-error-integral';

export interface BinomialSeriesModelSpec {
  readonly id: BinomialSeriesModelId;
  readonly exponentM: number | null;
  readonly radiusR: number;
  readonly validityIntervalLatex: string;
  readonly functionLatex: string;
  readonly seriesFormulaLatex: string;
  readonly generalTermLatex: string;
  readonly applicationDomainKey: 'binomial' | 'non-elementary-integral';
  readonly defaultX: number;
  readonly minX: number;
  readonly maxX: number;
  readonly stepX: number;
  readonly defaultOrderN: number;
  readonly minOrderN: number;
  readonly maxOrderN: number;
}

export interface BinomialSeriesInput {
  readonly modelId: BinomialSeriesModelId;
  readonly x: number;
  readonly orderN: number;
}

export interface BinomialSeriesTermRow {
  readonly indexK: number;
  readonly powerExponent: number;
  readonly coefficient: number;
  readonly termValue: number;
  readonly partialSum: number;
  readonly exactTarget: number;
  readonly absoluteError: number;
  readonly nextTermBound: number;
}

export interface BinomialSeriesCurveSample {
  readonly x: number;
  readonly exactY: number | null;
  readonly approxY: number;
  readonly insideRadius: boolean;
}

export interface BinomialSeriesResult {
  readonly spec: BinomialSeriesModelSpec;
  readonly x: number;
  readonly orderN: number;
  readonly insideValidityInterval: boolean;
  readonly exactValue: number;
  readonly polynomialApprox: number;
  readonly absoluteError: number;
  readonly nextOmittedTermMagnitude: number;
  readonly errorWithinNextTerm: boolean;
  readonly linearFirstOrderApprox: number;
  readonly rows: readonly BinomialSeriesTermRow[];
  readonly curveSamples: readonly BinomialSeriesCurveSample[];
}

const BINOMIAL_SERIES_SPECS: Record<BinomialSeriesModelId, BinomialSeriesModelSpec> = {
  'sqrt-binomial': {
    id: 'sqrt-binomial',
    exponentM: 0.5,
    radiusR: 1,
    validityIntervalLatex: '|x| < 1 \\; ([-1, 1])',
    functionLatex: 'f(x) = \\sqrt{1 + x} = (1 + x)^{1/2}',
    seriesFormulaLatex:
      '(1 + x)^{1/2} = 1 + \\frac{1}{2}x - \\frac{1}{8}x^2 + \\frac{1}{16}x^3 - \\frac{5}{128}x^4 + \\cdots',
    generalTermLatex: '\\binom{1/2}{k} x^k = \\frac{(1/2)(-1/2)\\cdots(1/2 - k + 1)}{k!} x^k',
    applicationDomainKey: 'binomial',
    defaultX: 0.5,
    minX: -0.85,
    maxX: 0.95,
    stepX: 0.05,
    defaultOrderN: 4,
    minOrderN: 1,
    maxOrderN: 10
  },
  'inv-sqrt-binomial': {
    id: 'inv-sqrt-binomial',
    exponentM: -0.5,
    radiusR: 1,
    validityIntervalLatex: '|x| < 1 \\; ((-1, 1])',
    functionLatex: 'f(x) = \\frac{1}{\\sqrt{1 + x}} = (1 + x)^{-1/2}',
    seriesFormulaLatex:
      '(1 + x)^{-1/2} = 1 - \\frac{1}{2}x + \\frac{3}{8}x^2 - \\frac{5}{16}x^3 + \\frac{35}{128}x^4 - \\cdots',
    generalTermLatex: '\\binom{-1/2}{k} x^k = (-1)^k \\frac{1 \\cdot 3 \\cdot 5 \\cdots (2k - 1)}{2^k k!} x^k',
    applicationDomainKey: 'binomial',
    defaultX: 0.5,
    minX: -0.75,
    maxX: 0.9,
    stepX: 0.05,
    defaultOrderN: 4,
    minOrderN: 1,
    maxOrderN: 10
  },
  'cbrt-binomial': {
    id: 'cbrt-binomial',
    exponentM: 1 / 3,
    radiusR: 1,
    validityIntervalLatex: '|x| < 1 \\; ([-1, 1])',
    functionLatex: 'f(x) = \\sqrt[3]{1 + x} = (1 + x)^{1/3}',
    seriesFormulaLatex:
      '(1 + x)^{1/3} = 1 + \\frac{1}{3}x - \\frac{1}{9}x^2 + \\frac{5}{81}x^3 - \\frac{10}{243}x^4 + \\cdots',
    generalTermLatex: '\\binom{1/3}{k} x^k = \\frac{(1/3)(-2/3)\\cdots(1/3 - k + 1)}{k!} x^k',
    applicationDomainKey: 'binomial',
    defaultX: 0.5,
    minX: -0.85,
    maxX: 0.95,
    stepX: 0.05,
    defaultOrderN: 4,
    minOrderN: 1,
    maxOrderN: 10
  },
  'gaussian-error-integral': {
    id: 'gaussian-error-integral',
    exponentM: null,
    radiusR: Number.POSITIVE_INFINITY,
    validityIntervalLatex: '(-\\infty, \\infty) \\; (R = \\infty)',
    functionLatex: 'F(x) = \\int_0^x e^{-t^2}\\,dt',
    seriesFormulaLatex:
      '\\int_0^x e^{-t^2}\\,dt = x - \\frac{x^3}{3 \\cdot 1!} + \\frac{x^5}{5 \\cdot 2!} - \\frac{x^7}{7 \\cdot 3!} + \\cdots',
    generalTermLatex: '(-1)^k \\frac{x^{2k+1}}{(2k + 1)k!}',
    applicationDomainKey: 'non-elementary-integral',
    defaultX: 0.5,
    minX: -1.4,
    maxX: 1.4,
    stepX: 0.05,
    defaultOrderN: 4,
    minOrderN: 1,
    maxOrderN: 10
  }
};

export function listBinomialSeriesModels(): readonly BinomialSeriesModelSpec[] {
  return [
    BINOMIAL_SERIES_SPECS['sqrt-binomial'],
    BINOMIAL_SERIES_SPECS['inv-sqrt-binomial'],
    BINOMIAL_SERIES_SPECS['cbrt-binomial'],
    BINOMIAL_SERIES_SPECS['gaussian-error-integral']
  ];
}

export function getBinomialSeriesModelSpec(
  modelId: BinomialSeriesModelId
): BinomialSeriesModelSpec {
  return BINOMIAL_SERIES_SPECS[modelId];
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

function factorial(n: number): number {
  let result = 1;
  for (let i = 2; i <= n; i += 1) {
    result *= i;
  }
  return result;
}

/**
 * Generalized binomial coefficient C(m, k) = m(m - 1)...(m - k + 1) / k!
 * for any real exponent m and non-negative integer k (Thomas 10.10, p. 639).
 */
export function generalizedBinomialCoefficient(m: number, k: number): number {
  const safeK = Math.max(0, Math.round(k));
  if (safeK === 0) {
    return 1;
  }
  let numerator = 1;
  for (let i = 0; i < safeK; i += 1) {
    numerator *= m - i;
  }
  return numerator / factorial(safeK);
}

/**
 * High-accuracy reference evaluation of the Gaussian integral \int_0^x e^{-t^2} dt
 * using 20 terms of its everywhere-convergent Maclaurin series.
 */
export function evaluateGaussianErrorIntegralExact(x: number): number {
  let sum = 0;
  for (let k = 0; k <= 20; k += 1) {
    const sign = k % 2 === 0 ? 1 : -1;
    const power = 2 * k + 1;
    sum += (sign * Math.pow(x, power)) / (power * factorial(k));
  }
  return sum;
}

export function evaluateExactBinomialTarget(
  modelId: BinomialSeriesModelId,
  x: number
): number | null {
  switch (modelId) {
    case 'sqrt-binomial':
      return 1 + x >= 0 ? Math.sqrt(1 + x) : null;
    case 'inv-sqrt-binomial':
      return 1 + x > 0 ? 1 / Math.sqrt(1 + x) : null;
    case 'cbrt-binomial':
      return Math.cbrt(1 + x);
    case 'gaussian-error-integral':
      return evaluateGaussianErrorIntegralExact(x);
  }
}

export function computeModelCoefficientAndPower(
  modelId: BinomialSeriesModelId,
  k: number
): { readonly coefficient: number; readonly powerExponent: number } {
  const safeK = Math.max(0, Math.round(k));
  const spec = BINOMIAL_SERIES_SPECS[modelId];
  if (spec.exponentM !== null) {
    return {
      coefficient: generalizedBinomialCoefficient(spec.exponentM, safeK),
      powerExponent: safeK
    };
  }
  const sign = safeK % 2 === 0 ? 1 : -1;
  const powerExponent = 2 * safeK + 1;
  return {
    coefficient: sign / (powerExponent * factorial(safeK)),
    powerExponent
  };
}

export function evaluateBinomialSeriesTerm(
  modelId: BinomialSeriesModelId,
  k: number,
  x: number
): number {
  const { coefficient, powerExponent } = computeModelCoefficientAndPower(modelId, k);
  return coefficient * Math.pow(x, powerExponent);
}

export function evaluateBinomialSeriesPartialSum(
  modelId: BinomialSeriesModelId,
  orderN: number,
  x: number
): number {
  let sum = 0;
  for (let k = 0; k <= orderN; k += 1) {
    sum += evaluateBinomialSeriesTerm(modelId, k, x);
  }
  return sum;
}

export function evaluateBinomialSeriesLab(
  input: BinomialSeriesInput
): BinomialSeriesResult {
  const spec = getBinomialSeriesModelSpec(input.modelId);
  const x = Number(clamp(input.x, spec.minX, spec.maxX).toFixed(4));
  const orderN = Math.round(clamp(input.orderN, spec.minOrderN, spec.maxOrderN));

  const exactNullable = evaluateExactBinomialTarget(spec.id, x);
  const exactValue = exactNullable ?? 0;
  const insideValidityInterval =
    !Number.isFinite(spec.radiusR) || Math.abs(x) < spec.radiusR;

  const rows: BinomialSeriesTermRow[] = [];
  let runningSum = 0;

  for (let k = 0; k <= orderN; k += 1) {
    const { coefficient, powerExponent } = computeModelCoefficientAndPower(spec.id, k);
    const termValue = coefficient * Math.pow(x, powerExponent);
    runningSum += termValue;
    const absoluteError = Math.abs(exactValue - runningSum);
    const nextTermBound = Math.abs(evaluateBinomialSeriesTerm(spec.id, k + 1, x));

    rows.push({
      indexK: k,
      powerExponent,
      coefficient,
      termValue,
      partialSum: runningSum,
      exactTarget: exactValue,
      absoluteError,
      nextTermBound
    });
  }

  const finalRow = rows[rows.length - 1]!;
  const linearFirstOrderApprox =
    spec.exponentM !== null ? 1 + spec.exponentM * x : x;

  const curveSamples: BinomialSeriesCurveSample[] = [];
  const xMinPlot = -1.35;
  const xMaxPlot = 1.35;
  const sampleCount = 72;

  for (let i = 0; i <= sampleCount; i += 1) {
    const sampleX = Number(
      (xMinPlot + ((xMaxPlot - xMinPlot) * i) / sampleCount).toFixed(4)
    );
    const exactY = evaluateExactBinomialTarget(spec.id, sampleX);
    const approxY = evaluateBinomialSeriesPartialSum(spec.id, orderN, sampleX);
    const insideRadius =
      !Number.isFinite(spec.radiusR) || Math.abs(sampleX) <= spec.radiusR;

    curveSamples.push({
      x: sampleX,
      exactY,
      approxY,
      insideRadius
    });
  }

  return {
    spec,
    x,
    orderN,
    insideValidityInterval,
    exactValue,
    polynomialApprox: finalRow.partialSum,
    absoluteError: finalRow.absoluteError,
    nextOmittedTermMagnitude: finalRow.nextTermBound,
    errorWithinNextTerm:
      finalRow.absoluteError <= finalRow.nextTermBound + 1e-12,
    linearFirstOrderApprox,
    rows,
    curveSamples
  };
}

