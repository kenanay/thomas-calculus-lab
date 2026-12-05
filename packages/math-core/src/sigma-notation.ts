/**
 * Pure mathematical engine for Thomas' Calculus 13e Chapter 5.2
 * "Sigma Notation and Limits of Finite Sums" (s. 309–316)
 *
 * Implements canonical closed-form summation formulas, step-by-step
 * term decompositions, algebraic limits of Riemann sums (n -> infinity),
 * and compensated summation algorithms (Kahan summation).
 *
 * Developer: Kenan AY
 */

export type SigmaSeriesId =
  | 'linear-integers'
  | 'sum-of-squares'
  | 'sum-of-cubes'
  | 'linear-combination';

export type RiemannLimitModelId =
  | 'riemann-parabola'
  | 'riemann-linear'
  | 'riemann-inverted-parabola'
  | 'riemann-cubic';

export interface SigmaSeriesMeta {
  readonly id: SigmaSeriesId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly formulaLatex: string;
  readonly closedFormLatex: string;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
  readonly defaultN: number;
}

export interface RiemannLimitMeta {
  readonly id: RiemannLimitModelId;
  readonly nameTr: string;
  readonly nameEn: string;
  readonly functionLatex: string;
  readonly intervalLatex: string;
  readonly a: number;
  readonly b: number;
  readonly rationalSumLatex: string;
  readonly exactArea: number;
  readonly descriptionTr: string;
  readonly descriptionEn: string;
}

export interface SigmaTerm {
  readonly index: number;
  readonly value: number;
  readonly partialSum: number;
}

export interface SigmaCalculationResult {
  readonly seriesId: SigmaSeriesId;
  readonly n: number;
  readonly terms: readonly SigmaTerm[];
  readonly iteratedSum: number;
  readonly closedFormSum: number;
  readonly matchesClosedForm: boolean;
  readonly difference: number;
}

export interface RiemannLimitStep {
  readonly n: number;
  readonly rnValue: number;
  readonly exactArea: number;
  readonly absoluteError: number;
  readonly asymptoticTerm1: number; // O(1/n) coefficient
  readonly asymptoticTerm2: number; // O(1/n^2) coefficient
}

export interface RiemannLimitResult {
  readonly modelId: RiemannLimitModelId;
  readonly currentN: number;
  readonly currentRn: number;
  readonly exactArea: number;
  readonly absoluteError: number;
  readonly convergenceSteps: readonly RiemannLimitStep[];
  readonly limitValue: number;
}

export interface KahanSimulationResult {
  readonly count: number;
  readonly trueAnalyticalSum: number;
  readonly naiveFloat32Sum: number;
  readonly kahanFloat32Sum: number;
  readonly naiveError: number;
  readonly kahanError: number;
  readonly improvementFactor: number;
}

export const SIGMA_SERIES_MODELS: readonly SigmaSeriesMeta[] = [
  {
    id: 'linear-integers',
    nameTr: 'Ardışık Tamsayılar: ∑ k',
    nameEn: 'Consecutive Integers: ∑ k',
    formulaLatex: '\\sum_{k=1}^n k',
    closedFormLatex: '\\frac{n(n+1)}{2}',
    descriptionTr: "Gauss'un çocuk yaşta keşfettiği meşhur üçgensel sayılar toplamı. n terimli aritmetik dizinin toplamıdır.",
    descriptionEn: "Gauss's celebrated triangular number sum: the arithmetic sum of the first n positive integers.",
    defaultN: 10,
  },
  {
    id: 'sum-of-squares',
    nameTr: 'Kareler Toplamı: ∑ k²',
    nameEn: 'Sum of Squares: ∑ k²',
    formulaLatex: '\\sum_{k=1}^n k^2',
    closedFormLatex: '\\frac{n(n+1)(2n+1)}{6}',
    descriptionTr: "Thomas 5.2'de parabolik alan hesabının belkemiği olan formül. Piramit bloklarının hacmini verir.",
    descriptionEn: "The structural foundation of parabolic area calculations in Thomas 5.2. Computes pyramidal stacked blocks.",
    defaultN: 8,
  },
  {
    id: 'sum-of-cubes',
    nameTr: 'Küpler Toplamı: ∑ k³',
    nameEn: 'Sum of Cubes: ∑ k³',
    formulaLatex: '\\sum_{k=1}^n k^3',
    closedFormLatex: '\\left[\\frac{n(n+1)}{2}\\right]^2',
    descriptionTr: 'Nicomachus Teoremi: İlk n küpün toplamı, ilk n tamsayının toplamının tam karesine eşittir.',
    descriptionEn: "Nicomachus's Theorem: The sum of the first n cubes equals the exact square of the sum of the first n integers.",
    defaultN: 6,
  },
  {
    id: 'linear-combination',
    nameTr: 'Lineer Kombinasyon: ∑ (3k² - 2k + 1)',
    nameEn: 'Linear Combination: ∑ (3k² - 2k + 1)',
    formulaLatex: '\\sum_{k=1}^n (3k^2 - 2k + 1)',
    closedFormLatex: '3\\frac{n(n+1)(2n+1)}{6} - 2\\frac{n(n+1)}{2} + n',
    descriptionTr: 'Sigma cebirsel doğrusallık kuralları: Sabit çarpanı dışarı alma ve toplamlara dağıtma kuralı.',
    descriptionEn: 'Algebraic linearity rules of Sigma: factoring constant multiples and distributing across sums and differences.',
    defaultN: 5,
  },
];

export const RIEMANN_LIMIT_MODELS: readonly RiemannLimitMeta[] = [
  {
    id: 'riemann-parabola',
    nameTr: 'Thomas Kanonik Parabolü: f(x) = x², [0, 1]',
    nameEn: 'Thomas Canonical Parabola: f(x) = x², [0, 1]',
    functionLatex: 'f(x) = x^2',
    intervalLatex: '[0, 1]',
    a: 0.0,
    b: 1.0,
    rationalSumLatex: 'R_n = \\frac{1}{3} + \\frac{1}{2n} + \\frac{1}{6n^2}',
    exactArea: 1.0 / 3.0,
    descriptionTr: "Thomas s. 313'te cebirsel limiti incelenen kanonik problem: 1/(2n) ve 1/(6n²) terimleri n sonsuza giderken sıfıra erir.",
    descriptionEn: 'Canonical problem from Thomas p. 313: terms 1/(2n) and 1/(6n²) evaporate as n tends to infinity, leaving 1/3.',
  },
  {
    id: 'riemann-linear',
    nameTr: 'Doğrusal Üçgen Alanı: f(x) = x, [0, 2]',
    nameEn: 'Linear Triangle Area: f(x) = x, [0, 2]',
    functionLatex: 'f(x) = x',
    intervalLatex: '[0, 2]',
    a: 0.0,
    b: 2.0,
    rationalSumLatex: 'R_n = 2 + \\frac{2}{n}',
    exactArea: 2.0,
    descriptionTr: 'Tabanı 2, yüksekliği 2 olan dik üçgenin alanı: R_n = 2 + 2/n dizisi n arttıkça kesin alan 2.0 değerine yaklaşır.',
    descriptionEn: 'Right triangle of base 2 and height 2: R_n = 2 + 2/n converges to exact geometric area 2.0.',
  },
  {
    id: 'riemann-inverted-parabola',
    nameTr: 'Ters Parabol Kemeri: f(x) = 1 - x², [0, 1]',
    nameEn: 'Inverted Parabola Arch: f(x) = 1 - x², [0, 1]',
    functionLatex: 'f(x) = 1 - x^2',
    intervalLatex: '[0, 1]',
    a: 0.0,
    b: 1.0,
    rationalSumLatex: 'R_n = \\frac{2}{3} - \\frac{1}{2n} - \\frac{1}{6n^2}',
    exactArea: 2.0 / 3.0,
    descriptionTr: "Thomas 5.1'deki ters parabolün cebirsel sağ uç limiti: R_n alt toplam olup n büyüdükçe 2/3 değerine alttan tırmanır.",
    descriptionEn: 'Algebraic limit of the inverted arch: R_n is a lower sum ascending to 2/3 as n approaches infinity.',
  },
  {
    id: 'riemann-cubic',
    nameTr: 'Ölçekli Parabol: f(x) = 3x², [0, 2]',
    nameEn: 'Scaled Parabola: f(x) = 3x², [0, 2]',
    functionLatex: 'f(x) = 3x^2',
    intervalLatex: '[0, 2]',
    a: 0.0,
    b: 2.0,
    rationalSumLatex: 'R_n = 8 + \\frac{12}{n} + \\frac{4}{n^2}',
    exactArea: 8.0,
    descriptionTr: "Thomas Ch. 5 Örnek 4: [0, 2] aralığında 3x² eğrisinin alanı, R_n = 8 + 12/n + 4/n² olup limit 8.0'dır.",
    descriptionEn: 'Thomas Ch. 5 Example 4: Area under 3x² on [0, 2], with R_n = 8 + 12/n + 4/n² converging strictly to 8.0.',
  },
];

export function getSigmaSeriesMeta(id: SigmaSeriesId): SigmaSeriesMeta {
  const found = SIGMA_SERIES_MODELS.find((m) => m.id === id);
  if (!found) {
    throw new Error(`Bilinmeyen Sigma serisi ID: ${id}`);
  }
  return found;
}

export function getRiemannLimitMeta(id: RiemannLimitModelId): RiemannLimitMeta {
  const found = RIEMANN_LIMIT_MODELS.find((m) => m.id === id);
  if (!found) {
    throw new Error(`Bilinmeyen Riemann limit modeli ID: ${id}`);
  }
  return found;
}

/**
 * Computes individual term a_k for a given Sigma series
 */
export function evaluateSigmaTerm(seriesId: SigmaSeriesId, k: number): number {
  switch (seriesId) {
    case 'linear-integers':
      return k;
    case 'sum-of-squares':
      return k * k;
    case 'sum-of-cubes':
      return k * k * k;
    case 'linear-combination':
      return 3 * k * k - 2 * k + 1;
  }
}

/**
 * Evaluates the exact closed-form sum analytically for n terms
 */
export function evaluateClosedFormSum(seriesId: SigmaSeriesId, n: number): number {
  if (n <= 0) return 0;
  switch (seriesId) {
    case 'linear-integers':
      return (n * (n + 1)) / 2;
    case 'sum-of-squares':
      return (n * (n + 1) * (2 * n + 1)) / 6;
    case 'sum-of-cubes': {
      const sum1 = (n * (n + 1)) / 2;
      return sum1 * sum1;
    }
    case 'linear-combination': {
      const sumSq = (n * (n + 1) * (2 * n + 1)) / 6;
      const sumLin = (n * (n + 1)) / 2;
      return 3 * sumSq - 2 * sumLin + n;
    }
  }
}

/**
 * Computes the complete Sigma series expansion, both iteratively and analytically
 */
export function calculateSigmaSeries(
  seriesId: SigmaSeriesId,
  n: number
): SigmaCalculationResult {
  const safeN = Math.max(1, Math.min(100, Math.round(n)));
  const terms: SigmaTerm[] = [];
  let runningSum = 0;

  for (let k = 1; k <= safeN; k++) {
    const val = evaluateSigmaTerm(seriesId, k);
    runningSum += val;
    terms.push({
      index: k,
      value: val,
      partialSum: runningSum,
    });
  }

  const closedFormSum = evaluateClosedFormSum(seriesId, safeN);
  const diff = Math.abs(runningSum - closedFormSum);

  return {
    seriesId,
    n: safeN,
    terms,
    iteratedSum: runningSum,
    closedFormSum,
    matchesClosedForm: diff < 1e-9,
    difference: diff,
  };
}

/**
 * Evaluates R_n as a rational function of n for the canonical Riemann models
 */
export function evaluateRationalRiemannSum(modelId: RiemannLimitModelId, n: number): number {
  if (n <= 0) return 0;
  switch (modelId) {
    case 'riemann-parabola':
      // R_n = 1/3 + 1/(2n) + 1/(6n^2)
      return 1.0 / 3.0 + 1.0 / (2.0 * n) + 1.0 / (6.0 * n * n);
    case 'riemann-linear':
      // R_n = 2 + 2/n
      return 2.0 + 2.0 / n;
    case 'riemann-inverted-parabola':
      // R_n = 2/3 - 1/(2n) - 1/(6n^2)
      return 2.0 / 3.0 - 1.0 / (2.0 * n) - 1.0 / (6.0 * n * n);
    case 'riemann-cubic':
      // R_n = 8 + 12/n + 4/n^2
      return 8.0 + 12.0 / n + 4.0 / (n * n);
  }
}

/**
 * Computes asymptotic decomposition coefficients for R_n:
 * R_n = Limit + C1 / n + C2 / n^2
 */
export function getRiemannAsymptoticCoefficients(modelId: RiemannLimitModelId): {
  limit: number;
  c1: number;
  c2: number;
} {
  switch (modelId) {
    case 'riemann-parabola':
      return { limit: 1.0 / 3.0, c1: 0.5, c2: 1.0 / 6.0 };
    case 'riemann-linear':
      return { limit: 2.0, c1: 2.0, c2: 0.0 };
    case 'riemann-inverted-parabola':
      return { limit: 2.0 / 3.0, c1: -0.5, c2: -1.0 / 6.0 };
    case 'riemann-cubic':
      return { limit: 8.0, c1: 12.0, c2: 4.0 };
  }
}

const DEFAULT_CONVERGENCE_NS = [4, 10, 50, 100, 1000, 10000] as const;

/**
 * Computes Riemann limit convergence data and error decay table
 */
export function calculateRiemannLimit(
  modelId: RiemannLimitModelId,
  currentN: number
): RiemannLimitResult {
  const meta = getRiemannLimitMeta(modelId);
  const { limit, c1, c2 } = getRiemannAsymptoticCoefficients(modelId);

  const safeN = Math.max(1, Math.round(currentN));
  const currentRn = evaluateRationalRiemannSum(modelId, safeN);
  const absoluteError = Math.abs(currentRn - meta.exactArea);

  const steps: RiemannLimitStep[] = DEFAULT_CONVERGENCE_NS.map((stepN) => {
    const val = evaluateRationalRiemannSum(modelId, stepN);
    return {
      n: stepN,
      rnValue: val,
      exactArea: meta.exactArea,
      absoluteError: Math.abs(val - meta.exactArea),
      asymptoticTerm1: c1 / stepN,
      asymptoticTerm2: c2 / (stepN * stepN),
    };
  });

  return {
    modelId,
    currentN: safeN,
    currentRn,
    exactArea: meta.exactArea,
    absoluteError,
    convergenceSteps: steps,
    limitValue: limit,
  };
}

/**
 * Simulates numerical precision loss in naive 32-bit floating point accumulation
 * vs Kahan Compensated Summation Algorithm for tensor reduction bridge.
 */
export function simulateKahanSummation(count: number = 100000): KahanSimulationResult {
  const safeCount = Math.max(1000, Math.min(500000, Math.round(count)));
  const itemValue = 0.00001; // small constant float
  const trueAnalyticalSum = safeCount * itemValue;

  // Naive 32-bit floating-point accumulation (using Math.fround)
  let naiveF32 = Math.fround(0.0);
  const itemF32 = Math.fround(itemValue);
  for (let i = 0; i < safeCount; i++) {
    naiveF32 = Math.fround(naiveF32 + itemF32);
  }

  // Kahan compensated summation (using 32-bit floats)
  let kahanSum = Math.fround(0.0);
  let c = Math.fround(0.0); // compensation for lost low-order bits
  for (let i = 0; i < safeCount; i++) {
    const y = Math.fround(itemF32 - c);
    const t = Math.fround(kahanSum + y);
    c = Math.fround(Math.fround(t - kahanSum) - y);
    kahanSum = t;
  }

  const naiveError = Math.abs(Number(naiveF32) - trueAnalyticalSum);
  const kahanError = Math.abs(Number(kahanSum) - trueAnalyticalSum);
  const improvementFactor = kahanError > 0 ? naiveError / kahanError : 1000.0;

  return {
    count: safeCount,
    trueAnalyticalSum,
    naiveFloat32Sum: Number(naiveF32),
    kahanFloat32Sum: Number(kahanSum),
    naiveError,
    kahanError,
    improvementFactor,
  };
}
