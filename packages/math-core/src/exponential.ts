/**
 * @file exponential.ts
 * Pure TypeScript mathematics engine for Thomas' Calculus 13e Section 1.5:
 * "Exponential Functions" (Üstel Fonksiyonlar, s. 36).
 *
 * Covers:
 * - Exponential evaluation f(x) = a^x (a > 0)
 * - Growth (a > 1) vs. Decay (0 < a < 1) classification
 * - Tangent slope at pivot point (0, 1): m = ln(a); for a = e, slope is 1.0
 * - Continuous compound limit: e_n = (1 + 1/n)^n
 * - AI Softmax bridge with temperature scaling and numerical overflow protection
 */

export type ExponentialBehavior = 'growth' | 'decay' | 'constant';

export type ExponentialPoint = Readonly<{
  x: number;
  y: number;
}>;

export type ExponentialCurve = Readonly<{
  base: number;
  behavior: ExponentialBehavior;
  tangentSlopeAtZero: number;
  points: readonly ExponentialPoint[];
  pivotPoint: Readonly<{x: 0; y: 1}>;
}>;

export type CompoundLimitStep = Readonly<{
  n: number;
  approximation: number;
  error: number;
}>;

export type SoftmaxResult = Readonly<{
  logits: readonly number[];
  temperature: number;
  probabilities: readonly number[];
  maxLogit: number;
  entropy: number;
  sumProbabilities: number;
  overflowProtected: boolean;
}>;

export const NATURAL_E = Math.E; // ~2.718281828459045

/**
 * Standard preset bases from Thomas 1.5
 */
export const PRESET_BASES = [
  {id: 'half', value: 0.5, labelTr: 'a = 1/2 (Azalma / Decay)', labelEn: 'a = 1/2 (Decay)'},
  {id: 'two', value: 2.0, labelTr: 'a = 2 (İkili Büyüme)', labelEn: 'a = 2 (Binary Growth)'},
  {id: 'e', value: Math.E, labelTr: 'a = e ≈ 2.718 (Doğal Taban)', labelEn: 'a = e ≈ 2.718 (Natural Base)'},
  {id: 'three', value: 3.0, labelTr: 'a = 3 (Üçlü Büyüme)', labelEn: 'a = 3 (Ternary Growth)'},
  {id: 'ten', value: 10.0, labelTr: 'a = 10 (Onluk / Desimal)', labelEn: 'a = 10 (Decimal Base)'}
] as const;

/**
 * Evaluates f(x) = a^x safely.
 */
export function evaluateExponential(base: number, x: number): number {
  if (base <= 0) {
    throw new RangeError(`Üstel fonksiyon tabanı pozitif olmalıdır; verilen: ${base}`);
  }
  return Math.pow(base, x);
}

/**
 * Classifies exponential behavior: growth (a > 1), decay (0 < a < 1), constant (a = 1).
 */
export function getExponentialBehavior(base: number): ExponentialBehavior {
  if (Math.abs(base - 1.0) < 1e-9) return 'constant';
  return base > 1.0 ? 'growth' : 'decay';
}

/**
 * Computes tangent slope at (0, 1):
 * d/dx [a^x]|_{x=0} = a^0 * ln(a) = ln(a).
 * When a = e, slope is exactly 1.
 */
export function getTangentSlopeAtZero(base: number): number {
  if (base <= 0) {
    throw new RangeError(`Taban pozitif olmalıdır: ${base}`);
  }
  return Math.log(base);
}

/**
 * Generates curve points for y = a^x over [xMin, xMax].
 */
export function generateExponentialCurve(
  base: number,
  xMin = -3,
  xMax = 3,
  numPoints = 120
): ExponentialCurve {
  if (base <= 0) {
    throw new RangeError(`Üstel taban a > 0 olmalıdır; verilen: ${base}`);
  }
  if (xMin >= xMax) {
    throw new RangeError(`xMin (${xMin}) < xMax (${xMax}) olmalıdır.`);
  }
  if (numPoints < 2) {
    throw new RangeError('numPoints en az 2 olmalıdır.');
  }

  const points: ExponentialPoint[] = [];
  const step = (xMax - xMin) / (numPoints - 1);

  for (let i = 0; i < numPoints; i += 1) {
    const x = xMin + i * step;
    const y = evaluateExponential(base, x);
    points.push({x, y});
  }

  return {
    base,
    behavior: getExponentialBehavior(base),
    tangentSlopeAtZero: getTangentSlopeAtZero(base),
    points,
    pivotPoint: {x: 0, y: 1}
  };
}

/**
 * Computes (1 + 1/n)^n compound sequence approximation for Euler's number e.
 */
export function computeCompoundLimitStep(n: number): CompoundLimitStep {
  if (n <= 0 || !Number.isFinite(n)) {
    throw new RangeError(`n pozitif bir sonlu sayı olmalıdır; verilen: ${n}`);
  }
  const approximation = Math.pow(1 + 1 / n, n);
  const error = Math.abs(approximation - NATURAL_E);
  return {
    n,
    approximation,
    error
  };
}

/**
 * AI Bridge: Numerically Stable Softmax with Temperature Scaling.
 *
 * sigma(z)_i = exp((z_i - max(z)) / T) / sum(exp((z_j - max(z)) / T))
 *
 * Subtracting max(z) guarantees exp(shifted) <= 1.0, eliminating
 * IEEE-754 floating point overflow (+Infinity) for large inputs (e.g. z > 710).
 */
export function computeSoftmax(
  logits: readonly number[],
  temperature = 1.0
): SoftmaxResult {
  if (!logits || logits.length === 0) {
    throw new Error('Softmax girdisi boş olamaz.');
  }
  if (temperature <= 0 || !Number.isFinite(temperature)) {
    throw new RangeError(`Sıcaklık (temperature) T > 0 olmalıdır; verilen: ${temperature}`);
  }

  const scaled = logits.map((val) => val / temperature);
  let maxLogit = -Infinity;
  for (const v of scaled) {
    if (v > maxLogit) {
      maxLogit = v;
    }
  }

  const overflowProtected = maxLogit > 50 || maxLogit < -50;

  // Numerically stable shift
  const exps = scaled.map((v) => Math.exp(v - maxLogit));
  const sumExps = exps.reduce((acc, curr) => acc + curr, 0);

  const probabilities = exps.map((val) => val / sumExps);
  const sumProbabilities = probabilities.reduce((acc, curr) => acc + curr, 0);

  // Shannon entropy in nats: H = -sum(p * ln(p))
  let entropy = 0;
  for (const p of probabilities) {
    if (p > 1e-15) {
      entropy -= p * Math.log(p);
    }
  }

  return {
    logits,
    temperature,
    probabilities,
    maxLogit,
    entropy,
    sumProbabilities,
    overflowProtected
  };
}
