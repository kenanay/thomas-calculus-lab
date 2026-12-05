/**
 * Thomas' Calculus 13e — Chapter 8.8
 * Improper Integrals: Infinite Limits of Integration and Vertical Asymptotes
 *
 * Implements pure mathematical functions for:
 * - Type I Improper Integrals (Infinite Upper Limit: [1, R] -> [1, inf))
 * - Type II Improper Integrals (Singular Integrand: [eps, 1] -> (0, 1])
 * - Exponential & Gaussian Tails
 * - Comparison Test (f(x) <= g(x))
 * - Cutoff sweeps and convergence verification
 * - Dynamic SVG visualization coordinates
 *
 * Developer: Kenan AY
 */

export type ImproperIntegralModelId =
  | 'type-1-p-integral'
  | 'type-2-singularity'
  | 'exponential-gaussian-tails'
  | 'comparison-test';

export interface ImproperIntegralModel {
  id: ImproperIntegralModelId;
  nameTr: string;
  nameEn: string;
  type: 'type-1' | 'type-2';
  formulaLatex: string;
  defaultP: number;
  minP: number;
  maxP: number;
  defaultCutoff: number; // R for type 1, epsilon for type 2
  minCutoff: number;
  maxCutoff: number;
  convergesByDefault: boolean;
  theoreticalLimit: number | null; // null if diverges
  descriptionTr: string;
  descriptionEn: string;
}

export const IMPROPER_INTEGRAL_MODELS: Record<ImproperIntegralModelId, ImproperIntegralModel> = {
  'type-1-p-integral': {
    id: 'type-1-p-integral',
    nameTr: 'Tip I: Sonsuz Sınır p-İntegrali (1/xᵖ) & Gabriel Borusu',
    nameEn: 'Type I: Infinite Limit p-Integral (1/xᵖ) & Gabriel\'s Horn',
    type: 'type-1',
    formulaLatex: '\\int_1^\\infty \\frac{dx}{x^p} = \\frac{1}{p-1} \\quad (p > 1)',
    defaultP: 2.0,
    minP: 0.5,
    maxP: 3.0,
    defaultCutoff: 10.0, // R
    minCutoff: 2.0,
    maxCutoff: 100.0,
    convergesByDefault: true,
    theoreticalLimit: 1.0, // for p=2: 1/(2-1) = 1.0
    descriptionTr: 'p > 1 için yakınsar (1/(p-1)), p <= 1 için ıraksar. p=2 Gabriel Borusunun sonlu hacmini (V = π), p=1 sonsuz yüzey alanını temsil eder.',
    descriptionEn: 'Converges for p > 1 to 1/(p-1), diverges for p <= 1. p=2 gives Gabriel\'s Horn finite volume (V = π), p=1 represents infinite surface area.'
  },
  'type-2-singularity': {
    id: 'type-2-singularity',
    nameTr: 'Tip II: Düşey Asimptot Tekilliği (0 noktasında 1/xᵖ)',
    nameEn: 'Type II: Vertical Asymptote Singularity (1/xᵖ at 0)',
    type: 'type-2',
    formulaLatex: '\\int_0^1 \\frac{dx}{x^p} = \\frac{1}{1-p} \\quad (p < 1)',
    defaultP: 0.5,
    minP: 0.2,
    maxP: 2.0,
    defaultCutoff: 0.01, // epsilon
    minCutoff: 0.001,
    maxCutoff: 0.5,
    convergesByDefault: true,
    theoreticalLimit: 2.0, // for p=0.5: 1/(1-0.5) = 2.0
    descriptionTr: 'x=0 civarında integrant sonsuza fırlar. p < 1 için yakınsar (1/(1-p)), p >= 1 için alan sonsuza ıraksar.',
    descriptionEn: 'Integrand shoots to infinity near x=0. Converges for p < 1 to 1/(1-p), diverges to infinity for p >= 1.'
  },
  'exponential-gaussian-tails': {
    id: 'exponential-gaussian-tails',
    nameTr: 'Üstel ve Gauss Hata Kuyruğu (e⁻ˣ ve e^(-x²/2))',
    nameEn: 'Exponential & Gaussian Tails (e⁻ˣ and e^(-x²/2))',
    type: 'type-1',
    formulaLatex: '\\int_0^\\infty e^{-x} \\, dx = 1.0, \\quad \\int_0^\\infty e^{-x^2/2} \\, dx = \\sqrt{\\frac{\\pi}{2}} \\approx 1.2533',
    defaultP: 1.0, // lambda
    minP: 0.5,
    maxP: 3.0,
    defaultCutoff: 6.0, // R
    minCutoff: 1.0,
    maxCutoff: 20.0,
    convergesByDefault: true,
    theoreticalLimit: 1.0,
    descriptionTr: 'Olasılık ve istatistikte normal dağılımın ve üstel dağılımın kuyruk integrali. Hızlı üstel sönümleme sayesinde her zaman yakınsar.',
    descriptionEn: 'Tail integrals of normal and exponential distributions. Always converges rapidly due to exponential decay.'
  },
  'comparison-test': {
    id: 'comparison-test',
    nameTr: 'Doğrudan Karşılaştırma Testi: 1/(x² + sin²x) ≤ 1/x²',
    nameEn: 'Direct Comparison Test: 1/(x² + sin²x) ≤ 1/x²',
    type: 'type-1',
    formulaLatex: '0 \\le \\frac{1}{x^2 + \\sin^2 x} \\le \\frac{1}{x^2} \\implies \\text{Yakınsar}',
    defaultP: 2.0,
    minP: 1.0,
    maxP: 3.0,
    defaultCutoff: 15.0, // R
    minCutoff: 2.0,
    maxCutoff: 100.0,
    convergesByDefault: true,
    theoreticalLimit: null, // No simple closed form, bounded by 1.0
    descriptionTr: 'f(x) <= g(x) eşitsizliğinde büyük fonksiyon yakınsıyorsa küçük fonksiyon da mutlaka yakınsar. g(x)=1/x² integrali 1.0 olup f(x)\'i sınırlar.',
    descriptionEn: 'When 0 <= f(x) <= g(x), convergence of larger integral g forces convergence of f. Here g(x)=1/x² integrates to 1.0.'
  }
};

/**
 * Evaluates the integrand f(x) for the given model.
 */
export function evaluateImproperIntegrand(
  modelId: ImproperIntegralModelId,
  x: number,
  p: number = 2.0
): number {
  if (x <= 0) {
    if (modelId === 'type-1-p-integral' || modelId === 'type-2-singularity') return 1e12;
  }

  switch (modelId) {
    case 'type-1-p-integral':
      return 1.0 / Math.pow(x, p);

    case 'type-2-singularity':
      return 1.0 / Math.pow(x, p);

    case 'exponential-gaussian-tails':
      // e^(-p * x)
      return Math.exp(-p * x);

    case 'comparison-test': {
      const denom = Math.pow(x, p) + Math.pow(Math.sin(x), 2);
      return 1.0 / denom;
    }

    default:
      return 0;
  }
}

export interface ConvergenceCheckResult {
  converges: boolean;
  limitValue: number | null;
  cutoffIntegral: number;
  residual: number | null;
  explanationTr: string;
  explanationEn: string;
}

/**
 * Computes the definite integral over the truncated range and determines the analytical limit.
 */
export function evaluateImproperState(
  modelId: ImproperIntegralModelId,
  p: number,
  cutoff: number
): ConvergenceCheckResult {
  switch (modelId) {
    case 'type-1-p-integral': {
      const R = Math.max(1.0001, cutoff);
      const converges = p > 1.0;
      const limitValue = converges ? 1.0 / (p - 1.0) : null;

      let cutoffIntegral: number;
      if (Math.abs(p - 1.0) < 1e-6) {
        cutoffIntegral = Math.log(R);
      } else {
        cutoffIntegral = (1.0 - Math.pow(R, 1.0 - p)) / (p - 1.0);
      }

      const residual = converges && limitValue !== null ? Math.abs(limitValue - cutoffIntegral) : null;

      return {
        converges,
        limitValue,
        cutoffIntegral,
        residual,
        explanationTr: converges
          ? `p = ${p.toFixed(2)} > 1 olduğundan integral 1/(p - 1) = ${(limitValue ?? 0).toFixed(4)} değerine yakınsar.`
          : `p = ${p.toFixed(2)} <= 1 olduğundan integral R → ∞ iken sonsuza (+∞) ıraksar.`,
        explanationEn: converges
          ? `Since p = ${p.toFixed(2)} > 1, the integral converges to 1/(p - 1) = ${(limitValue ?? 0).toFixed(4)}.`
          : `Since p = ${p.toFixed(2)} <= 1, the integral diverges to +∞ as R → ∞.`
      };
    }

    case 'type-2-singularity': {
      const eps = Math.max(1e-6, Math.min(0.9999, cutoff));
      const converges = p < 1.0;
      const limitValue = converges ? 1.0 / (1.0 - p) : null;

      let cutoffIntegral: number;
      if (Math.abs(p - 1.0) < 1e-6) {
        cutoffIntegral = -Math.log(eps);
      } else {
        cutoffIntegral = (1.0 - Math.pow(eps, 1.0 - p)) / (1.0 - p);
      }

      const residual = converges && limitValue !== null ? Math.abs(limitValue - cutoffIntegral) : null;

      return {
        converges,
        limitValue,
        cutoffIntegral,
        residual,
        explanationTr: converges
          ? `p = ${p.toFixed(2)} < 1 olduğundan integral 1/(1 - p) = ${(limitValue ?? 0).toFixed(4)} değerine yakınsar.`
          : `p = ${p.toFixed(2)} >= 1 olduğundan integral ε → 0⁺ iken sonsuza (+∞) ıraksar.`,
        explanationEn: converges
          ? `Since p = ${p.toFixed(2)} < 1, the integral converges to 1/(1 - p) = ${(limitValue ?? 0).toFixed(4)}.`
          : `Since p = ${p.toFixed(2)} >= 1, the integral diverges to +∞ as ε → 0⁺.`
      };
    }

    case 'exponential-gaussian-tails': {
      const R = Math.max(0.1, cutoff);
      const lambda = Math.max(0.1, p);
      const limitValue = 1.0 / lambda;
      const cutoffIntegral = (1.0 - Math.exp(-lambda * R)) / lambda;
      const residual = Math.abs(limitValue - cutoffIntegral);

      return {
        converges: true,
        limitValue,
        cutoffIntegral,
        residual,
        explanationTr: `Üstel sönümleme nedeniyle integral her zaman 1/λ = ${limitValue.toFixed(4)} değerine yakınsar.`,
        explanationEn: `Due to exponential decay, the integral always converges to 1/λ = ${limitValue.toFixed(4)}.`
      };
    }

    case 'comparison-test': {
      const R = Math.max(1.1, cutoff);
      // High-precision composite Simpson on [1, R]
      const nSteps = 200;
      const h = (R - 1.0) / nSteps;
      let sum = evaluateImproperIntegrand('comparison-test', 1.0, p) + evaluateImproperIntegrand('comparison-test', R, p);
      for (let i = 1; i < nSteps; i++) {
        const x = 1.0 + i * h;
        const w = i % 2 === 1 ? 4 : 2;
        sum += w * evaluateImproperIntegrand('comparison-test', x, p);
      }
      const cutoffIntegral = (h / 3.0) * sum;
      const converges = p > 1.0;
      const gBound = 1.0 / (p - 1.0);

      return {
        converges,
        limitValue: null, // bounded by gBound
        cutoffIntegral,
        residual: null,
        explanationTr: converges
          ? `0 <= f(x) <= 1/x^${p.toFixed(1)} ve ∫₁^∞ (1/x^${p.toFixed(1)})dx = ${gBound.toFixed(3)} yakınsak olduğundan f(x) de yakınsar.`
          : `p <= 1 durumunda karşılaştırma testi yakınsaklık garantisi vermez, integral ıraksayabilir.`,
        explanationEn: converges
          ? `Since 0 <= f(x) <= 1/x^${p.toFixed(1)} and ∫₁^∞ (1/x^${p.toFixed(1)})dx = ${gBound.toFixed(3)} converges, f(x) also converges.`
          : `For p <= 1, comparison test does not guarantee convergence; integral may diverge.`
      };
    }

    default:
      return {
        converges: false,
        limitValue: null,
        cutoffIntegral: 0,
        residual: null,
        explanationTr: '',
        explanationEn: ''
      };
  }
}

export interface CutoffSweepPoint {
  cutoff: number;
  integralValue: number;
  residual: number | null;
}

/**
 * Generates sweep table data across progressive cutoffs to visualize convergence / divergence trends.
 */
export function generateCutoffSweep(
  modelId: ImproperIntegralModelId,
  p: number
): CutoffSweepPoint[] {
  const model = IMPROPER_INTEGRAL_MODELS[modelId];

  let cutoffs: number[];
  if (model.type === 'type-1') {
    cutoffs = [2, 5, 10, 25, 50, 100];
  } else {
    cutoffs = [0.5, 0.2, 0.1, 0.05, 0.01, 0.001];
  }

  return cutoffs.map((c) => {
    const res = evaluateImproperState(modelId, p, c);
    return {
      cutoff: c,
      integralValue: res.cutoffIntegral,
      residual: res.residual
    };
  });
}

export interface ImproperVisualGeometry {
  curvePoints: { x: number; y: number }[];
  fillPath: string; // SVG path command for shaded area under curve
  cutoffX: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

/**
 * Generates geometric curves and shaded area polygon for SVG rendering.
 */
export function generateImproperVisualGeometry(
  modelId: ImproperIntegralModelId,
  p: number,
  cutoff: number
): ImproperVisualGeometry {
  const model = IMPROPER_INTEGRAL_MODELS[modelId];
  const curvePoints: { x: number; y: number }[] = [];

  let minX: number;
  let maxX: number;
  let cutoffX: number;

  if (model.type === 'type-1') {
    minX = modelId === 'exponential-gaussian-tails' ? 0.0 : 1.0;
    maxX = Math.max(10.0, cutoff * 1.2);
    cutoffX = cutoff;
  } else {
    // Type 2: [0, 1]
    minX = 0.0;
    maxX = 1.0;
    cutoffX = cutoff;
  }

  const numSamples = 200;
  let maxY = 1.0;

  // Sampling
  const startX = model.type === 'type-2' ? Math.max(0.005, cutoff * 0.5) : minX;
  for (let i = 0; i <= numSamples; i++) {
    const x = startX + (i / numSamples) * (maxX - startX);
    const y = evaluateImproperIntegrand(modelId, x, p);
    curvePoints.push({ x, y });
    if (y > maxY && y < 20.0) maxY = y; // cap visual spikes
  }

  maxY = Math.min(10.0, maxY * 1.2);

  // SVG shaded fill path under the active cutoff interval
  let fillPath = '';
  const fillSamples = 80;

  if (model.type === 'type-1') {
    // Shaded area on [minX, cutoffX]
    fillPath = `M ${minX} 0`;
    for (let i = 0; i <= fillSamples; i++) {
      const x = minX + (i / fillSamples) * (cutoffX - minX);
      const y = Math.min(10.0, evaluateImproperIntegrand(modelId, x, p));
      fillPath += ` L ${x} ${y}`;
    }
    fillPath += ` L ${cutoffX} 0 Z`;
  } else {
    // Shaded area on [cutoffX, 1.0] (Type 2 avoids singularity at 0)
    fillPath = `M ${cutoffX} 0`;
    for (let i = 0; i <= fillSamples; i++) {
      const x = cutoffX + (i / fillSamples) * (1.0 - cutoffX);
      const y = Math.min(10.0, evaluateImproperIntegrand(modelId, x, p));
      fillPath += ` L ${x} ${y}`;
    }
    fillPath += ` L 1 0 Z`;
  }

  return {
    curvePoints,
    fillPath,
    cutoffX,
    minX,
    maxX,
    minY: 0,
    maxY
  };
}

export interface ImproperIntegralsState {
  modelId: ImproperIntegralModelId;
  p: number;
  cutoff: number;
  evalResult: ConvergenceCheckResult;
  sweep: CutoffSweepPoint[];
}

/**
 * Calculates complete state for the reactive studio.
 */
export function calculateImproperIntegralsState(
  modelId: ImproperIntegralModelId,
  p: number,
  cutoff: number
): ImproperIntegralsState {
  const evalResult = evaluateImproperState(modelId, p, cutoff);
  const sweep = generateCutoffSweep(modelId, p);

  return {
    modelId,
    p,
    cutoff,
    evalResult,
    sweep
  };
}
