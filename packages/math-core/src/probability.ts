/**
 * Thomas' Calculus 13e — Chapter 8.9
 * Probability: Continuous Random Variables, Density Functions, and Expected Value
 *
 * Implements pure mathematical functions for:
 * - Probability Density Functions (PDF - f(x) >= 0, integral f(x)dx = 1.0)
 * - Cumulative Distribution Functions (CDF - F(x) = P(X <= x) = integral_-inf^x f(t)dt)
 * - Interval Probabilities: P(a <= X <= b) = F(b) - F(a) = integral_a^b f(x)dx
 * - Expected Value (Mean: mu = integral x f(x)dx)
 * - Variance (sigma^2 = integral (x - mu)^2 f(x)dx = E[X^2] - mu^2) & Standard Deviation (sigma)
 * - 4 Canonical Distributions: Exponential, Uniform, Normal (Gaussian), Triangular Ramp
 * - SVG Coordinate & Shaded Area Path Generators for Dual PDF/CDF Displays
 *
 * Developer: Kenan AY
 */

export type ProbabilityDistributionId =
  | 'exponential'
  | 'uniform'
  | 'normal'
  | 'triangular-ramp';

export interface ProbabilityDistributionConfig {
  id: ProbabilityDistributionId;
  nameTr: string;
  nameEn: string;
  formulaLatex: string;
  cdfLatex: string;
  paramNameTr: string;
  paramNameEn: string;
  paramSymbol: string;
  defaultParam: number; // c for exponential, B for uniform (with A=0), sigma for normal (with mu=0), H for triangular
  minParam: number;
  maxParam: number;
  paramStep: number;
  defaultA: number;
  defaultB: number;
  displayMinX: number;
  displayMaxX: number;
  descriptionTr: string;
  descriptionEn: string;
}

export const PROBABILITY_DISTRIBUTIONS: Record<
  ProbabilityDistributionId,
  ProbabilityDistributionConfig
> = {
  exponential: {
    id: 'exponential',
    nameTr: 'Üstel Dağılım (Exponential Distribution)',
    nameEn: 'Exponential Distribution',
    formulaLatex: 'f(x) = c e^{-cx} \\quad (x \\ge 0, \\; c > 0)',
    cdfLatex: 'F(x) = 1 - e^{-cx} \\quad (x \\ge 0)',
    paramNameTr: 'Bozunma / Oran Parametresi (c)',
    paramNameEn: 'Rate / Decay Parameter (c)',
    paramSymbol: 'c',
    defaultParam: 0.5,
    minParam: 0.2,
    maxParam: 2.0,
    paramStep: 0.1,
    defaultA: 0.0,
    defaultB: 2.0,
    displayMinX: 0.0,
    displayMaxX: 6.0,
    descriptionTr:
      'Ömrü, radyoaktif bozunmayı ve sunucu bekleme sürelerini modelleyen hafızasız sürekli dağılım. μ = 1/c, σ = 1/c.',
    descriptionEn:
      'Memoryless continuous distribution modeling waiting times, radioactive decay, and server arrivals. μ = 1/c, σ = 1/c.'
  },
  uniform: {
    id: 'uniform',
    nameTr: 'Tekdüze Dağılım (Uniform Distribution on [0, B])',
    nameEn: 'Uniform Distribution on [0, B]',
    formulaLatex: 'f(x) = \\frac{1}{B} \\quad (0 \\le x \\le B)',
    cdfLatex: 'F(x) = \\frac{x}{B} \\quad (0 \\le x \\le B)',
    paramNameTr: 'Üst Sınır Parametresi (B)',
    paramNameEn: 'Upper Bound Parameter (B)',
    paramSymbol: 'B',
    defaultParam: 4.0,
    minParam: 2.0,
    maxParam: 8.0,
    paramStep: 0.5,
    defaultA: 1.0,
    defaultB: 3.0,
    displayMinX: 0.0,
    displayMaxX: 6.0,
    descriptionTr:
      'Aralıktaki her alt aralığın eşit olasılığa sahip olduğu sabit yoğunluk dağılımı. μ = B/2, σ² = B²/12.',
    descriptionEn:
      'Constant density distribution where intervals of equal length have equal probability. μ = B/2, σ² = B²/12.'
  },
  normal: {
    id: 'normal',
    nameTr: 'Normal / Gauss Dağılımı (Gaussian Distribution, μ=0)',
    nameEn: 'Gaussian / Normal Distribution (μ=0)',
    formulaLatex:
      'f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-x^2 / (2\\sigma^2)}',
    cdfLatex: 'F(x) = \\frac{1}{2} \\left[1 + \\text{erf}\\left(\\frac{x}{\\sigma \\sqrt{2}}\\right)\\right]',
    paramNameTr: 'Standart Sapma Parametresi (σ)',
    paramNameEn: 'Standard Deviation Parameter (σ)',
    paramSymbol: 'σ',
    defaultParam: 1.0,
    minParam: 0.5,
    maxParam: 2.0,
    paramStep: 0.1,
    defaultA: -1.0,
    defaultB: 1.0,
    displayMinX: -4.0,
    displayMaxX: 4.0,
    descriptionTr:
      'Merkezi Limit Teoreminin temeli olan çan eğrisi. Dönüm noktaları ±σ noktasındadır. 68-95-99.7 ampirik kuralı geçerlidir.',
    descriptionEn:
      'The foundational bell curve of the Central Limit Theorem. Inflection points occur at ±σ. Follows the 68-95-99.7 empirical rule.'
  },
  'triangular-ramp': {
    id: 'triangular-ramp',
    nameTr: 'Doğrusal Rampa Dağılımı (Linear Ramp on [0, H])',
    nameEn: 'Linear Ramp Distribution on [0, H]',
    formulaLatex: 'f(x) = \\frac{2x}{H^2} \\quad (0 \\le x \\le H)',
    cdfLatex: 'F(x) = \\frac{x^2}{H^2} \\quad (0 \\le x \\le H)',
    paramNameTr: 'Rampa Tepe Noktası (H)',
    paramNameEn: 'Ramp Upper Limit (H)',
    paramSymbol: 'H',
    defaultParam: 3.0,
    minParam: 2.0,
    maxParam: 6.0,
    paramStep: 0.5,
    defaultA: 0.0,
    defaultB: 2.0,
    displayMinX: 0.0,
    displayMaxX: 5.0,
    descriptionTr:
      'Olasılık yoğunluğunun x ile doğrusal arttığı rampa dağılımı. Ağırlaşan kütle merkezi sağa kayar: μ = (2/3)H, σ² = H²/18.',
    descriptionEn:
      'Ramp distribution where probability density increases linearly with x. Center of mass shifts right: μ = (2/3)H, σ² = H²/18.'
  }
};

/**
 * Highly accurate rational approximation of error function erf(z)
 * Abramowitz and Stegun 7.1.26 (maximum absolute error < 1.5e-7).
 */
export function evaluateErf(z: number): number {
  const sign = z >= 0 ? 1 : -1;
  const x = Math.abs(z);

  const p = 0.3275911;
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;

  const t = 1.0 / (1.0 + p * x);
  const poly = ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t;
  const result = 1.0 - poly * Math.exp(-x * x);

  return sign * result;
}

/**
 * Evaluates the Probability Density Function (PDF) f(x) for the given distribution.
 */
export function evaluatePdf(
  distId: ProbabilityDistributionId,
  param: number,
  x: number
): number {
  switch (distId) {
    case 'exponential': {
      const c = Math.max(0.001, param);
      return x >= 0 ? c * Math.exp(-c * x) : 0;
    }
    case 'uniform': {
      const B = Math.max(0.001, param);
      return x >= 0 && x <= B ? 1.0 / B : 0;
    }
    case 'normal': {
      const sigma = Math.max(0.001, param);
      const coeff = 1.0 / (sigma * Math.sqrt(2 * Math.PI));
      return coeff * Math.exp(-(x * x) / (2 * sigma * sigma));
    }
    case 'triangular-ramp': {
      const H = Math.max(0.001, param);
      return x >= 0 && x <= H ? (2.0 * x) / (H * H) : 0;
    }
  }
}

/**
 * Evaluates the Cumulative Distribution Function (CDF) F(x) = P(X <= x).
 */
export function evaluateCdf(
  distId: ProbabilityDistributionId,
  param: number,
  x: number
): number {
  switch (distId) {
    case 'exponential': {
      const c = Math.max(0.001, param);
      return x <= 0 ? 0 : 1.0 - Math.exp(-c * x);
    }
    case 'uniform': {
      const B = Math.max(0.001, param);
      if (x <= 0) return 0;
      if (x >= B) return 1.0;
      return x / B;
    }
    case 'normal': {
      const sigma = Math.max(0.001, param);
      return 0.5 * (1.0 + evaluateErf(x / (sigma * Math.sqrt(2))));
    }
    case 'triangular-ramp': {
      const H = Math.max(0.001, param);
      if (x <= 0) return 0;
      if (x >= H) return 1.0;
      return (x * x) / (H * H);
    }
  }
}

export interface DistributionStatistics {
  mean: number; // Expected Value E[X]
  variance: number; // Var(X) = E[X^2] - mu^2
  standardDeviation: number; // sigma = sqrt(Var)
  intervalProbability: number; // P(a <= X <= b) = F(b) - F(a)
  cdfA: number; // F(a)
  cdfB: number; // F(b)
}

/**
 * Calculates theoretical statistical metrics for the given distribution and interval [a, b].
 */
export function calculateProbabilityStatistics(
  distId: ProbabilityDistributionId,
  param: number,
  a: number,
  b: number
): DistributionStatistics {
  const low = Math.min(a, b);
  const high = Math.max(a, b);

  const cdfA = evaluateCdf(distId, param, low);
  const cdfB = evaluateCdf(distId, param, high);
  const intervalProbability = Math.max(0, Math.min(1.0, cdfB - cdfA));

  let mean = 0;
  let variance = 0;

  switch (distId) {
    case 'exponential': {
      const c = Math.max(0.001, param);
      mean = 1.0 / c;
      variance = 1.0 / (c * c);
      break;
    }
    case 'uniform': {
      const B = Math.max(0.001, param);
      mean = B / 2.0;
      variance = (B * B) / 12.0;
      break;
    }
    case 'normal': {
      const sigma = Math.max(0.001, param);
      mean = 0.0;
      variance = sigma * sigma;
      break;
    }
    case 'triangular-ramp': {
      const H = Math.max(0.001, param);
      mean = (2.0 / 3.0) * H;
      variance = (H * H) / 18.0;
      break;
    }
  }

  const standardDeviation = Math.sqrt(variance);

  return {
    mean,
    variance,
    standardDeviation,
    intervalProbability,
    cdfA,
    cdfB
  };
}

export interface ProbabilityVisualGeometry {
  pdfCurvePoints: { x: number; y: number }[];
  cdfCurvePoints: { x: number; y: number }[];
  shadedAreaPath: string; // SVG path string for shaded area under PDF between a and b
  minX: number;
  maxX: number;
  maxPdfY: number;
  maxCdfY: number; // Always 1.0
}

/**
 * Generates coordinate arrays and SVG paths for dual PDF/CDF synchronized visualization.
 */
export function generateProbabilityVisualGeometry(
  distId: ProbabilityDistributionId,
  param: number,
  a: number,
  b: number,
  resolution: number = 200
): ProbabilityVisualGeometry {
  const cfg = PROBABILITY_DISTRIBUTIONS[distId];
  const minX = cfg.displayMinX;
  const maxX = cfg.displayMaxX;
  const low = Math.min(a, b);
  const high = Math.max(a, b);

  const step = (maxX - minX) / resolution;
  const pdfCurvePoints: { x: number; y: number }[] = [];
  const cdfCurvePoints: { x: number; y: number }[] = [];

  let maxPdfY = 0.1;

  for (let i = 0; i <= resolution; i++) {
    const x = minX + i * step;
    const pdfY = evaluatePdf(distId, param, x);
    const cdfY = evaluateCdf(distId, param, x);

    if (pdfY > maxPdfY) maxPdfY = pdfY;

    pdfCurvePoints.push({ x, y: pdfY });
    cdfCurvePoints.push({ x, y: cdfY });
  }

  // Add 15% headroom above max PDF height for visual comfort
  maxPdfY *= 1.15;

  // Construct shaded polygon under PDF between low and high
  // Points: (low, 0) -> (low, f(low)) -> curve samples -> (high, f(high)) -> (high, 0) -> Z
  const clampedLow = Math.max(minX, Math.min(maxX, low));
  const clampedHigh = Math.max(minX, Math.min(maxX, high));

  const shadeStep = (clampedHigh - clampedLow) / 60;
  let shadedAreaPath = `M ${clampedLow} 0 L ${clampedLow} ${evaluatePdf(distId, param, clampedLow)}`;

  for (let i = 1; i <= 60; i++) {
    const sx = clampedLow + i * shadeStep;
    const sy = evaluatePdf(distId, param, sx);
    shadedAreaPath += ` L ${sx} ${sy}`;
  }

  shadedAreaPath += ` L ${clampedHigh} 0 Z`;

  return {
    pdfCurvePoints,
    cdfCurvePoints,
    shadedAreaPath,
    minX,
    maxX,
    maxPdfY,
    maxCdfY: 1.0
  };
}

export interface ProbabilityFullState {
  distConfig: ProbabilityDistributionConfig;
  stats: DistributionStatistics;
  geometry: ProbabilityVisualGeometry;
}

/**
 * Single pure calculation function feeding all synchronized lab views.
 */
export function calculateProbabilityState(
  distId: ProbabilityDistributionId,
  param: number,
  a: number,
  b: number
): ProbabilityFullState {
  const distConfig = PROBABILITY_DISTRIBUTIONS[distId];
  const stats = calculateProbabilityStatistics(distId, param, a, b);
  const geometry = generateProbabilityVisualGeometry(distId, param, a, b);

  return {
    distConfig,
    stats,
    geometry
  };
}
